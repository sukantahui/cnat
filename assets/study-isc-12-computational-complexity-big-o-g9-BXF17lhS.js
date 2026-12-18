import{b as d,j as e,a9 as t}from"./vendor-react-core-ChRuzK86.js";import{F as c,T as h}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const g=`/**\r
 * Recursive Tree Traversals: Inorder, Preorder, Postorder\r
 * Time Complexity: O(n) — each node visited once\r
 * Space Complexity: O(h) — recursion stack depth = height of tree\r
 * \r
 * For a balanced tree: O(log n) space\r
 * For a skewed tree: O(n) space\r
 */\r
public class TreeTraversals {\r
    // Simple binary tree node\r
    static class Node {\r
        int data;\r
        Node left, right;\r
        Node(int data) {\r
            this.data = data;\r
            left = right = null;\r
        }\r
    }\r
\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        // Build a sample tree\r
        Node root = buildTree();\r
\r
        System.out.println("=== Tree Traversals ===");\r
        System.out.println("Tree structure: 1 → 2, 3; 2 → 4, 5; 3 → 6, 7");\r
\r
        // Inorder\r
        System.out.println("\\n1. Inorder (Left, Root, Right):");\r
        callCount = 0;\r
        maxDepth = 0;\r
        inorder(root);\r
        System.out.println("\\n   Calls: " + callCount + ", Depth: " + maxDepth);\r
\r
        // Preorder\r
        System.out.println("\\n2. Preorder (Root, Left, Right):");\r
        callCount = 0;\r
        maxDepth = 0;\r
        preorder(root);\r
        System.out.println("\\n   Calls: " + callCount + ", Depth: " + maxDepth);\r
\r
        // Postorder\r
        System.out.println("\\n3. Postorder (Left, Right, Root):");\r
        callCount = 0;\r
        maxDepth = 0;\r
        postorder(root);\r
        System.out.println("\\n   Calls: " + callCount + ", Depth: " + maxDepth);\r
\r
        System.out.println("\\nAll traversals visit each node once → O(n) time");\r
        System.out.println("Depth = height of tree → O(h) space");\r
    }\r
\r
    public static Node buildTree() {\r
        Node root = new Node(1);\r
        root.left = new Node(2);\r
        root.right = new Node(3);\r
        root.left.left = new Node(4);\r
        root.left.right = new Node(5);\r
        root.right.left = new Node(6);\r
        root.right.right = new Node(7);\r
        return root;\r
    }\r
\r
    // Inorder: Left, Root, Right\r
    public static void inorder(Node node) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
        String indent = "  ".repeat(depth - 1);\r
        System.out.print(indent + "visiting " + node.data + "\\n");\r
        inorder(node.left);\r
        inorder(node.right);\r
        depth--;\r
    }\r
\r
    // Preorder: Root, Left, Right\r
    public static void preorder(Node node) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
        String indent = "  ".repeat(depth - 1);\r
        System.out.print(indent + "visiting " + node.data + "\\n");\r
        preorder(node.left);\r
        preorder(node.right);\r
        depth--;\r
    }\r
\r
    // Postorder: Left, Right, Root\r
    public static void postorder(Node node) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
        String indent = "  ".repeat(depth - 1);\r
        postorder(node.left);\r
        postorder(node.right);\r
        System.out.print(indent + "visiting " + node.data + "\\n");\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,u=`/**\r
 * Analyzes tree traversal recursion depth for different tree shapes.\r
 * Compares balanced trees vs skewed trees.\r
 */\r
public class TreeAnalysis {\r
    static class Node {\r
        int data;\r
        Node left, right;\r
        Node(int data) { this.data = data; }\r
    }\r
\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10;\r
\r
        System.out.println("=== Tree Analysis: Balanced vs Skewed ===");\r
        System.out.println("Number of nodes: " + n);\r
        System.out.println();\r
\r
        // Balanced tree\r
        Node balancedRoot = buildBalancedTree(1, n);\r
        maxDepth = 0;\r
        inorder(balancedRoot);\r
        System.out.println("Balanced tree height: " + maxDepth);\r
        System.out.println("Balanced tree: O(log n) space ~ " + (int)(Math.log(n)/Math.log(2)));\r
\r
        // Skewed tree\r
        Node skewedRoot = buildSkewedTree(n);\r
        maxDepth = 0;\r
        inorder(skewedRoot);\r
        System.out.println("Skewed tree height: " + maxDepth);\r
        System.out.println("Skewed tree: O(n) space ~ " + n);\r
\r
        System.out.println("\\nTime is O(n) for both — only space differs.");\r
        System.out.println("Balanced trees are more memory-efficient for recursion.");\r
    }\r
\r
    // Build a balanced BST from 1 to n\r
    public static Node buildBalancedTree(int start, int end) {\r
        if (start > end) return null;\r
        int mid = start + (end - start) / 2;\r
        Node node = new Node(mid);\r
        node.left = buildBalancedTree(start, mid - 1);\r
        node.right = buildBalancedTree(mid + 1, end);\r
        return node;\r
    }\r
\r
    // Build a skewed tree (right-skewed, like a linked list)\r
    public static Node buildSkewedTree(int n) {\r
        Node root = new Node(1);\r
        Node current = root;\r
        for (int i = 2; i <= n; i++) {\r
            current.right = new Node(i);\r
            current = current.right;\r
        }\r
        return root;\r
    }\r
\r
    // Inorder traversal to measure depth\r
    public static void inorder(Node node) {\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
        inorder(node.left);\r
        inorder(node.right);\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,y=`import java.util.Stack;\r
\r
/**\r
 * Compares recursive and iterative inorder traversal.\r
 * Both are O(n) time.\r
 * Recursive: O(h) space (call stack)\r
 * Iterative: O(h) space (explicit stack)\r
 * \r
 * Iterative avoids stack overflow for very deep trees.\r
 */\r
public class IterativeTraversal {\r
    static class Node {\r
        int data;\r
        Node left, right;\r
        Node(int data) { this.data = data; }\r
    }\r
\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        // Build a skewed tree (worst-case for recursion)\r
        int n = 100;\r
        Node root = buildSkewedTree(n);\r
\r
        System.out.println("=== Recursive vs Iterative Traversal ===");\r
        System.out.println("Skewed tree with " + n + " nodes");\r
        System.out.println();\r
\r
        // Recursive inorder (may stack overflow for large n)\r
        System.out.println("1. Recursive inorder:");\r
        long start = System.nanoTime();\r
        callCount = 0;\r
        maxDepth = 0;\r
        recursiveInorder(root);\r
        long end = System.nanoTime();\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Max depth: " + maxDepth);\r
        System.out.println("   Space: O(n) = " + n + " (call stack)");\r
\r
        // Iterative inorder (safe for large n)\r
        System.out.println("\\n2. Iterative inorder (explicit stack):");\r
        start = System.nanoTime();\r
        int iterDepth = iterativeInorder(root);\r
        end = System.nanoTime();\r
        System.out.println("   Time: " + (end - start) + " ns");\r
        System.out.println("   Max stack size: " + iterDepth);\r
        System.out.println("   Space: O(n) = " + n + " (explicit stack)");\r
\r
        System.out.println("\\nBoth are O(n) time and O(h) space.");\r
        System.out.println("Iterative avoids recursion stack overflow for deep trees.");\r
        System.out.println("For a balanced tree, both would use O(log n) space.");\r
    }\r
\r
    // Build a right-skewed tree\r
    public static Node buildSkewedTree(int n) {\r
        Node root = new Node(1);\r
        Node current = root;\r
        for (int i = 2; i <= n; i++) {\r
            current.right = new Node(i);\r
            current = current.right;\r
        }\r
        return root;\r
    }\r
\r
    // Recursive inorder with depth tracking\r
    public static void recursiveInorder(Node node) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
        recursiveInorder(node.left);\r
        // visit node\r
        recursiveInorder(node.right);\r
        depth--;\r
    }\r
\r
    // Iterative inorder using explicit stack\r
    public static int iterativeInorder(Node root) {\r
        Stack<Node> stack = new Stack<>();\r
        Node current = root;\r
        int maxStackSize = 0;\r
\r
        while (current != null || !stack.isEmpty()) {\r
            while (current != null) {\r
                stack.push(current);\r
                if (stack.size() > maxStackSize) maxStackSize = stack.size();\r
                current = current.left;\r
            }\r
            current = stack.pop();\r
            // visit current\r
            current = current.right;\r
        }\r
        return maxStackSize;\r
    }\r
\r
    private static int depth = 0;\r
}`,b=[{question:"What is the recurrence for tree traversals?",shortAnswer:"T(n) = T(k) + T(n-1-k) + O(1), T(0) = O(1)",explanation:"Each node is visited once, and each visit does constant work.",hint:"Visit each node once.",level:"basic",codeExample:"// T(n) = T(k) + T(n-1-k) + 1"},{question:"What is the time complexity of recursive tree traversals?",shortAnswer:"O(n) — linear time.",explanation:"Every node in the tree is visited exactly once.",hint:"Visit every node.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of recursive tree traversals?",shortAnswer:"O(h) — where h is the height of the tree.",explanation:"The recursion stack depth equals the height of the tree.",hint:"Stack depth = height.",level:"basic",codeExample:"// O(h)"},{question:"What is the space complexity for a balanced tree?",shortAnswer:"O(log n) — the height is logarithmic.",explanation:"A balanced tree has height O(log n), so stack space is O(log n).",hint:"log n.",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the space complexity for a skewed tree?",shortAnswer:"O(n) — the height is linear.",explanation:"A skewed tree has height O(n), so stack space is O(n).",hint:"O(n).",level:"intermediate",codeExample:"// O(n)"},{question:"What is the order of nodes in preorder traversal?",shortAnswer:"Root → Left → Right.",explanation:"Visit the root first, then recursively traverse the left subtree, then the right.",hint:"Root first.",level:"basic",codeExample:"// visit(node); preorder(left); preorder(right);"},{question:"What is the order of nodes in inorder traversal?",shortAnswer:"Left → Root → Right.",explanation:"Recursively traverse the left subtree, then visit the root, then the right.",hint:"Left, Root, Right.",level:"basic",codeExample:"// inorder(left); visit(node); inorder(right);"},{question:"What is the order of nodes in postorder traversal?",shortAnswer:"Left → Right → Root.",explanation:"Recursively traverse the left subtree, then the right, then visit the root.",hint:"Left, Right, Root.",level:"basic",codeExample:"// postorder(left); postorder(right); visit(node);"},{question:"What is the base case for recursive tree traversal?",shortAnswer:"If the node is null, return.",explanation:"The recursion stops when it reaches a null child.",hint:"null check.",level:"basic",codeExample:"// if (node == null) return;"},{question:"Why does tree traversal take O(n) time?",shortAnswer:"Because every node is visited exactly once.",explanation:"There are n nodes, and each node is processed in constant time.",hint:"Visit each node once.",level:"basic",codeExample:"// n visits"},{question:"Can recursive tree traversal cause a stack overflow?",shortAnswer:"Yes, for a very skewed tree with depth > stack size limit.",explanation:"A skewed tree has height O(n), which can exceed the recursion stack limit.",hint:"Skewed tree.",level:"intermediate",codeExample:"// StackOverflowError for large skewed trees"},{question:"How can you avoid stack overflow in tree traversal?",shortAnswer:"Use iterative traversal with an explicit stack.",explanation:"Iterative traversal uses a stack on the heap, which can handle larger sizes.",hint:"Iterative.",level:"intermediate",codeExample:"// Stack<Node> stack = new Stack<>();"},{question:"What is the time complexity of iterative tree traversal?",shortAnswer:"O(n) — same as recursive.",explanation:"Each node is still visited once.",hint:"O(n).",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of iterative tree traversal?",shortAnswer:"O(h) — same as recursive, but the stack is on the heap.",explanation:"The explicit stack still has size O(h) in the worst case.",hint:"O(h).",level:"intermediate",codeExample:"// O(h) space"},{question:"What is the height of a balanced binary tree?",shortAnswer:"O(log n) — where n is the number of nodes.",explanation:"A balanced tree has height at most log₂(n).",hint:"log n.",level:"basic",codeExample:"// ~log₂(n)"},{question:"What is the height of a skewed binary tree?",shortAnswer:"O(n) — linear height.",explanation:"A skewed tree is essentially a linked list, so height = n.",hint:"n.",level:"basic",codeExample:"// n"},{question:"What is the recurrence for tree traversal in terms of n (balanced)?",shortAnswer:"T(n) = 2T(n/2) + O(1) → O(n).",explanation:"For a balanced tree, each subtree has n/2 nodes.",hint:"2T(n/2) + 1.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + 1"},{question:"What is the recurrence for tree traversal in terms of n (skewed)?",shortAnswer:"T(n) = T(n-1) + O(1) → O(n).",explanation:"For a skewed tree, the recursion is linear.",hint:"T(n-1) + 1.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the space complexity of tree traversal for a perfectly balanced tree?",shortAnswer:"O(log n) — the height is log₂(n).",explanation:"The recursion stack depth is the height of the tree.",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the space complexity of tree traversal for a tree that is a linked list?",shortAnswer:"O(n) — the height is n.",explanation:"A tree that is a linked list has height n, so stack depth is n.",hint:"O(n).",level:"intermediate",codeExample:"// O(n)"},{question:"What traversal would you use to get sorted order from a BST?",shortAnswer:"Inorder traversal.",explanation:"Inorder traversal of a BST visits nodes in ascending order.",hint:"Inorder.",level:"basic",codeExample:"// inorder gives sorted order"},{question:"What traversal would you use to copy a tree?",shortAnswer:"Preorder traversal.",explanation:"Preorder visits root first, which is useful for creating a copy.",hint:"Preorder.",level:"intermediate",codeExample:"// preorder for copying"},{question:"What traversal would you use to delete a tree?",shortAnswer:"Postorder traversal.",explanation:"Postorder visits children before the parent, so you can delete children first.",hint:"Postorder.",level:"intermediate",codeExample:"// postorder for deletion"},{question:"What is the time complexity of Morris traversal?",shortAnswer:"O(n) — linear time, O(1) space.",explanation:"Morris traversal uses threaded binary trees to traverse without recursion or stack.",hint:"O(1) space.",level:"advanced",codeExample:"// O(n) time, O(1) space"},{question:"Can tree traversal be done in O(1) space recursively?",shortAnswer:"No, recursion inherently uses O(h) stack space.",explanation:"Recursive calls consume stack space proportional to the depth.",hint:"No.",level:"advanced",codeExample:"// recursion uses stack"},{question:"What is the space complexity of Morris traversal?",shortAnswer:"O(1) — constant space (no recursion, no stack).",explanation:"Morris traversal uses the tree's null pointers to traverse without extra memory.",hint:"O(1).",level:"advanced",codeExample:"// O(1) space"},{question:"What is the recurrence for the number of recursive calls in tree traversal?",shortAnswer:"C(n) = C(k) + C(n-1-k) + 1, C(0) = 1 → O(n).",explanation:"Each node causes one call (plus null checks).",hint:"C(n) = C(k) + C(n-1-k) + 1.",level:"advanced",codeExample:"// C(n) = C(k) + C(n-1-k) + 1"},{question:"What is the maximum recursion depth for inorder traversal of a skewed tree?",shortAnswer:"n — the height of the tree.",explanation:"For a skewed tree, the deepest path has n nodes.",hint:"n.",level:"intermediate",codeExample:"// depth = n"},{question:"What is the maximum recursion depth for inorder traversal of a balanced tree?",shortAnswer:"log₂(n) — the height of the tree.",explanation:"For a balanced tree, the height is logarithmic.",hint:"log n.",level:"intermediate",codeExample:"// depth = log₂(n)"},{question:"Can tree traversal be parallelized?",shortAnswer:"Yes, subtrees can be traversed in parallel.",explanation:"Left and right subtrees are independent, so they can be processed concurrently.",hint:"Parallel.",level:"advanced",codeExample:"// parallel traversal"},{question:"What is the time complexity of tree traversal with n nodes and height h?",shortAnswer:"O(n) — independent of height.",explanation:"Time is determined by the number of nodes, not the height.",hint:"O(n).",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of tree traversal with n nodes and height h?",shortAnswer:"O(h) — depends on the height.",explanation:"The recursion stack depth is the height of the tree.",hint:"O(h).",level:"basic",codeExample:"// O(h)"}],v=()=>{const[s,l]=d.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 45"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Tree Traversals"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n) time"})," and",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:" O(h) space"})," of recursive tree traversals — understanding how the tree shape affects the recursion stack."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What are Recursive Tree Traversals?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Tree traversals"})," are algorithms that visit every node in a tree data structure exactly once. The three classic ",e.jsx("strong",{children:"depth-first traversals"})," are:"]}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Preorder:"})," Visit root, then left subtree, then right subtree."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Inorder:"})," Visit left subtree, then root, then right subtree."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Postorder:"})," Visit left subtree, then right subtree, then root."]})]}),e.jsxs("p",{children:["For a binary tree with ",e.jsx("strong",{children:"n"})," nodes, the recurrence is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(left) + T(right) + O(1),   T(0) = O(1)"}),"This gives ",e.jsx("strong",{children:"O(n)"})," time for all traversals. The space complexity is ",e.jsx("strong",{children:"O(h)"}),", where ",e.jsx("strong",{children:"h"})," is the height of the tree — O(log n) for balanced trees, O(n) for skewed trees."]}),e.jsx("p",{children:"Think of it like exploring a family tree: you start at the root, visit all descendants in a systematic order. The depth of your recursion is the height of the tree — the path from root to the deepest leaf."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Types of Tree Traversals"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{type:"Preorder",order:"Root → Left → Right",use:"Copying a tree, prefix expression evaluation.",icon:"🌳"},{type:"Inorder",order:"Left → Root → Right",use:"BST traversal gives sorted order.",icon:"🔢"},{type:"Postorder",order:"Left → Right → Root",use:"Deleting a tree, postfix expression evaluation.",icon:"🗑️"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:r.type}),e.jsx("p",{className:"text-sm font-mono text-gray-500 dark:text-gray-400 mt-1",children:r.order}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:r.use})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{traversal:"Preorder",time:"O(n)",space:"O(h) — O(log n) balanced, O(n) skewed",example:"n=1000, balanced: ~10 depth, skewed: ~1000 depth"},{traversal:"Inorder",time:"O(n)",space:"O(h) — same as above",example:"n=1000, balanced: ~10 depth, skewed: ~1000 depth"},{traversal:"Postorder",time:"O(n)",space:"O(h) — same as above",example:"n=1000, balanced: ~10 depth, skewed: ~1000 depth"}].map((r,a)=>e.jsxs("div",{className:t(i(a+3),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.traversal}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Recursion Depth"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Tree traversal recursion depth",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow45",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursion Depth = Height of Tree (h)"}),e.jsx("text",{x:"150",y:"45",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Balanced: h = O(log n)"}),e.jsx("circle",{cx:"150",cy:"65",r:"12",fill:"#818cf8"}),e.jsx("line",{x1:"150",y1:"77",x2:"130",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"150",y1:"77",x2:"170",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"130",cy:"105",r:"10",fill:"#34d399"}),e.jsx("circle",{cx:"170",cy:"105",r:"10",fill:"#34d399"}),e.jsx("line",{x1:"130",y1:"115",x2:"120",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"130",y1:"115",x2:"140",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"170",y1:"115",x2:"160",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"170",y1:"115",x2:"180",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"120",cy:"140",r:"8",fill:"#f472b6"}),e.jsx("circle",{cx:"140",cy:"140",r:"8",fill:"#f472b6"}),e.jsx("circle",{cx:"160",cy:"140",r:"8",fill:"#f472b6"}),e.jsx("circle",{cx:"180",cy:"140",r:"8",fill:"#f472b6"}),e.jsx("text",{x:"150",y:"175",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Depth ~3"}),e.jsx("text",{x:"650",y:"45",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Skewed: h = O(n)"}),e.jsx("circle",{cx:"650",cy:"65",r:"12",fill:"#f87171"}),e.jsx("line",{x1:"650",y1:"77",x2:"650",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"105",r:"10",fill:"#f87171",opacity:"0.8"}),e.jsx("line",{x1:"650",y1:"115",x2:"650",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"140",r:"8",fill:"#f87171",opacity:"0.7"}),e.jsx("line",{x1:"650",y1:"148",x2:"650",y2:"160",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"170",r:"7",fill:"#f87171",opacity:"0.6"}),e.jsx("text",{x:"650",y:"200",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Depth ~5"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Balanced tree → O(log n) stack space. Skewed tree → O(n) stack space."}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Time = O(n) for both — each node visited once."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"The recursion depth depends on the tree's height. Balanced trees give O(log n) space; skewed trees give O(n) space."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(k) + T(n-1-k) + O(1),   T(0) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Where ",e.jsx("strong",{children:"k"})," is the size of the left subtree, and ",e.jsx("strong",{children:"n-1-k"})," is the size of the right subtree. Each node is visited once with O(1) work."]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:["For any split, T(n) = T(k) + T(n-1-k) + 1 solves to ",e.jsx("strong",{children:"O(n)"}),"."]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:["The space complexity is determined by the recursion depth = ",e.jsx("strong",{children:"height of the tree"}),"."]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (all traversals)"]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(h)"})," where h is tree height"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"File System:"})," ","Traversing a directory structure to list all files or calculate total size uses tree traversal. A balanced directory tree (like a well-organized file system) uses less stack space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Expression Parsing:"})," ","Evaluating arithmetic expressions using an expression tree uses postorder traversal."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Classroom Example:"})," ","A school in ",e.jsx("strong",{children:"Barrackpore"})," has a school hierarchy: Principal (root) → Heads of Departments → Teachers → Students. Recursive traversal visits every person in the hierarchy once."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Game AI:"})," ","Exploring game trees (like chess) uses tree traversal. The recursion depth is the depth of the game tree (number of moves ahead)."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iterative traversal for very deep trees",desc:"Recursive traversal can cause stack overflow for skewed trees. Use an explicit stack."},{tip:"Balanced trees = O(log n) space",desc:"If your tree is balanced (like an AVL tree), the recursion stack is only O(log n)."},{tip:"All traversals are O(n) time",desc:"Every node is visited exactly once, so time complexity is always linear."},{tip:"Choose traversal based on your use case",desc:"Preorder for copying, inorder for BST sorted order, postorder for deletion."}].map((r,a)=>e.jsxs("div",{className:t(i(a+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without if (node == null) return, the recursion never terminates."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming space is always O(log n):"})," For a skewed tree, space is O(n), not O(log n). Always consider the tree height."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing preorder, inorder, and postorder:"})," Each has a specific order of visiting nodes. Practice tracing each on the same tree."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overlooking the difference between time and space:"})," Time is always O(n), but space depends on the tree shape."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using recursion on very large skewed trees:"})," This can cause stack overflow. Use iterative traversal for safety.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Susmita"})," once wrote an inorder traversal for a skewed tree of 1 million nodes and got a StackOverflowError. She learned to use iterative traversal for large trees."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative traversal"})," for very deep trees (h > 1000) to avoid stack overflow."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Know your tree shape"})," — balanced vs skewed determines space complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Write the recurrence"})," — T(n) = T(k) + T(n-1-k) + O(1) → O(n) — to understand the complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use the right traversal"})," for the right task: inorder for BST sorted output, preorder for copying, postorder for deletion."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for tree traversals?","✅ Do you know the time complexity (O(n)) and why?","✅ Do you know the space complexity (O(h)) and why?","✅ Can you implement inorder, preorder, and postorder?","✅ Do you understand the difference between balanced and skewed trees?","✅ Can you identify when to use recursive vs iterative traversal?"].map((r,a)=>e.jsx("div",{className:t(i(a+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a tree with n nodes, how many recursive calls are made? Each node is visited once, so n calls (plus null checks). That's O(n) time."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if the tree is a balanced binary tree? The height is log₂(n), so stack space is O(log n). What if it's a skewed tree (like a linked list)? The height is n, so stack space is O(n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a hierarchical organization with a principal, department heads, teachers, and students. The recursion depth for traversing this hierarchy is the depth of the tree (number of levels). A balanced hierarchy uses less stack space than a deeply nested one."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tree Traversals — Inorder, Preorder, Postorder"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Demonstrates recursive tree traversals with call count and depth tracking."}),e.jsx(o,{fileModule:g,title:"TreeTraversals.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Tree Analysis — Balanced vs Skewed"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares the recursion depth for balanced and skewed trees."}),e.jsx(o,{fileModule:u,title:"TreeAnalysis.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Iterative Traversal — O(n) Time, O(h) Space (Explicit Stack)"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares recursive and iterative (stack-based) inorder traversal."}),e.jsx(o,{fileModule:y,title:"IterativeTraversal.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(c,{title:"Complexity of Recursive Tree Traversals — FAQs",questions:b})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Tree traversals are the foundation of many algorithms. I emphasize that the time complexity is always 
              O(n) because each node is visited once. The space complexity, however, depends on the tree shape. 
              Students often forget that the recursion stack depth is the height of the tree, not the number of nodes. 
              A balanced tree gives O(log n) space, while a skewed tree gives O(n). This is a great opportunity 
              to discuss the importance of balanced trees and the risk of stack overflow in recursive traversals. 
              Practice all three traversals on the same tree to see the different orders. Also, show the iterative 
              versions to demonstrate how to avoid recursion stack limits.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 45 · Complexity of Recursive Tree Traversals · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},U=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Recursive Merge Sort\r
 * Recurrence: T(n) = 2T(n/2) + O(n), T(1) = O(1)\r
 * Time Complexity: O(n log n) in all cases\r
 * Space Complexity: O(n) — auxiliary array for merging\r
 */\r
public class MergeSortRecursive {\r
    private static int comparisons = 0;\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {38, 27, 43, 3, 9, 82, 10};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        callCount = 0;\r
        maxDepth = 0;\r
        mergeSort(arr, 0, arr.length - 1);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Expected depth for n=" + arr.length + ": " + (int)(Math.log(arr.length)/Math.log(2)) + " levels");\r
        System.out.println("Time Complexity: O(n log n)");\r
        System.out.println("Space Complexity: O(n)");\r
    }\r
\r
    public static void mergeSort(int[] arr, int left, int right) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (left < right) {\r
            int mid = left + (right - left) / 2;\r
            mergeSort(arr, left, mid);\r
            mergeSort(arr, mid + 1, right);\r
            merge(arr, left, mid, right);\r
        }\r
        depth--;\r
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
        System.arraycopy(arr, left, leftArr, 0, n1);\r
        System.arraycopy(arr, mid + 1, rightArr, 0, n2);\r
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
\r
    private static int depth = 0;\r
}`,k=`/**\r
 * Analyzes merge sort performance: comparisons, call count, depth.\r
 * Shows the number of comparisons for different input sizes.\r
 */\r
public class MergeSortAnalysis {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        System.out.println("=== Merge Sort Analysis ===\\n");\r
\r
        int[] sizes = {10, 100, 1000, 10000};\r
\r
        System.out.println("n\\tComparisons (approx)\\tTheoretical n log₂(n)");\r
        System.out.println("----------------------------------------------");\r
\r
        for (int n : sizes) {\r
            int[] arr = generateRandomArray(n);\r
            comparisons = 0;\r
            mergeSort(arr, 0, arr.length - 1);\r
            double nLogN = n * (Math.log(n) / Math.log(2));\r
            System.out.printf("%d\\t%d\\t\\t\\t%.0f\\n", n, comparisons, nLogN);\r
        }\r
\r
        System.out.println("\\nActual comparisons are close to n log₂(n).");\r
        System.out.println("Merge sort is Θ(n log n) in all cases.");\r
\r
        // Show depth\r
        System.out.println("\\nRecursion depth for n=1000:");\r
        int n = 1000;\r
        int depth = (int)(Math.log(n) / Math.log(2)) + 1;\r
        System.out.println("Depth = " + depth + " levels (log₂(1000) ≈ 10)");\r
        System.out.println("Space complexity: O(n) for auxiliary array + O(log n) for stack = O(n)");\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        java.util.Random rand = new java.util.Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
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
            comparisons++;\r
            if (L[i] <= R[j]) arr[k++] = L[i++];\r
            else arr[k++] = R[j++];\r
        }\r
        while (i < n1) arr[k++] = L[i++];\r
        while (j < n2) arr[k++] = R[j++];\r
    }\r
}`,j=`/**\r
 * Compares merge sort with other sorting algorithms:\r
 * - Recursive Merge Sort (O(n log n) time, O(n) space)\r
 * - Iterative Merge Sort (O(n log n) time, O(n) space, O(1) stack)\r
 * - QuickSort (O(n log n) average, O(n²) worst)\r
 * - Insertion Sort (O(n²) worst, O(n) best)\r
 * \r
 * For small n, insertion sort can be faster.\r
 */\r
public class MergeSortComparison {\r
    public static void main(String[] args) {\r
        int n = 1000;\r
\r
        System.out.println("=== Sorting Algorithm Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        int[] arr = generateRandomArray(n);\r
\r
        // 1. Recursive Merge Sort\r
        long start = System.nanoTime();\r
        int[] mergeArr = arr.clone();\r
        MergeSortRecursive.mergeSort(mergeArr, 0, mergeArr.length - 1);\r
        long end = System.nanoTime();\r
        System.out.println("1. Recursive Merge Sort: " + (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n log n) time, O(n) space");\r
\r
        // 2. Iterative Merge Sort (bottom-up)\r
        start = System.nanoTime();\r
        int[] iterMergeArr = arr.clone();\r
        iterativeMergeSort(iterMergeArr);\r
        end = System.nanoTime();\r
        System.out.println("2. Iterative Merge Sort: " + (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n log n) time, O(n) space, O(1) stack");\r
\r
        // 3. QuickSort (average O(n log n))\r
        start = System.nanoTime();\r
        int[] quickArr = arr.clone();\r
        quickSort(quickArr, 0, quickArr.length - 1);\r
        end = System.nanoTime();\r
        System.out.println("3. QuickSort: " + (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n log n) average, O(n²) worst");\r
\r
        // 4. Insertion Sort (for comparison, use smaller n to keep time reasonable)\r
        System.out.println("\\nFor small n (n=100):");\r
        int smallN = 100;\r
        int[] smallArr = generateRandomArray(smallN);\r
\r
        start = System.nanoTime();\r
        int[] insertArr = smallArr.clone();\r
        insertionSort(insertArr);\r
        end = System.nanoTime();\r
        System.out.println("Insertion Sort (n=" + smallN + "): " + (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n²) worst, O(n) best — good for small n.");\r
\r
        System.out.println("\\nMerge sort is guaranteed O(n log n) and stable.");\r
        System.out.println("Quicksort is faster on average but O(n²) worst-case.");\r
        System.out.println("Iterative merge sort avoids recursion stack overhead.");\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        java.util.Random rand = new java.util.Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
\r
    // Iterative (bottom-up) merge sort\r
    public static void iterativeMergeSort(int[] arr) {\r
        int n = arr.length;\r
        int[] temp = new int[n];\r
        for (int size = 1; size < n; size *= 2) {\r
            for (int left = 0; left < n - size; left += 2 * size) {\r
                int mid = left + size - 1;\r
                int right = Math.min(left + 2 * size - 1, n - 1);\r
                merge(arr, temp, left, mid, right);\r
            }\r
        }\r
    }\r
\r
    public static void merge(int[] arr, int[] temp, int left, int mid, int right) {\r
        int i = left, j = mid + 1, k = left;\r
        while (i <= mid && j <= right) {\r
            if (arr[i] <= arr[j]) temp[k++] = arr[i++];\r
            else temp[k++] = arr[j++];\r
        }\r
        while (i <= mid) temp[k++] = arr[i++];\r
        while (j <= right) temp[k++] = arr[j++];\r
        System.arraycopy(temp, left, arr, left, right - left + 1);\r
    }\r
\r
    // QuickSort (simple implementation)\r
    public static void quickSort(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int pi = partition(arr, low, high);\r
            quickSort(arr, low, pi - 1);\r
            quickSort(arr, pi + 1, high);\r
        }\r
    }\r
\r
    public static int partition(int[] arr, int low, int high) {\r
        int pivot = arr[high];\r
        int i = low - 1;\r
        for (int j = low; j < high; j++) {\r
            if (arr[j] <= pivot) {\r
                i++;\r
                int temp = arr[i];\r
                arr[i] = arr[j];\r
                arr[j] = temp;\r
            }\r
        }\r
        int temp = arr[i + 1];\r
        arr[i + 1] = arr[high];\r
        arr[high] = temp;\r
        return i + 1;\r
    }\r
\r
    // Insertion sort\r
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
}`,w=[{question:"What is the recurrence for merge sort?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Two recursive calls on half the input, plus O(n) work to merge.",hint:"Divide and conquer.",level:"basic",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the time complexity of merge sort?",shortAnswer:"O(n log n) in all cases (best, worst, average).",explanation:"The recurrence T(n) = 2T(n/2) + O(n) solves to O(n log n).",hint:"n log n.",level:"basic",codeExample:"// O(n log n)"},{question:"What is the space complexity of merge sort?",shortAnswer:"O(n) — for the auxiliary array used during merging.",explanation:"The merge step requires a temporary array of size n.",hint:"Auxiliary array.",level:"intermediate",codeExample:"// O(n) space"},{question:"Is merge sort stable?",shortAnswer:"Yes, merge sort is stable.",explanation:"Equal elements preserve their relative order during merging.",hint:"Stable sort.",level:"intermediate",codeExample:"// stable"},{question:"What is the best-case time complexity of merge sort?",shortAnswer:"Θ(n log n) — the same as worst-case.",explanation:"Merge sort always divides and merges, regardless of input order.",hint:"All cases same.",level:"basic",codeExample:"// Θ(n log n)"},{question:"What is the worst-case time complexity of merge sort?",shortAnswer:"Θ(n log n) — the same as best-case.",explanation:"No matter the input, merge sort performs O(n log n) comparisons.",hint:"Guaranteed.",level:"basic",codeExample:"// Θ(n log n)"},{question:"How many comparisons does merge sort make for n elements?",shortAnswer:"About n log₂(n) comparisons in all cases.",explanation:"The exact number is between (n log₂(n))/2 and n log₂(n) - n.",hint:"n log n.",level:"intermediate",codeExample:"// ~n log n comparisons"},{question:"What is the main advantage of merge sort over quicksort?",shortAnswer:"Merge sort has guaranteed O(n log n) performance and is stable.",explanation:"Quicksort can be O(n²) in the worst case; merge sort is always O(n log n).",hint:"Guaranteed performance.",level:"intermediate",codeExample:"// merge sort is guaranteed"},{question:"What is the main disadvantage of merge sort?",shortAnswer:"It uses O(n) extra space, unlike quicksort which is in-place.",explanation:"The temporary array doubles the memory usage.",hint:"Extra space.",level:"basic",codeExample:"// O(n) space"},{question:"How does merge sort work?",shortAnswer:"Divide the array into halves, recursively sort each half, then merge them.",explanation:"This is the classic divide-and-conquer approach.",hint:"Divide and conquer.",level:"basic",codeExample:"// split, sort, merge"},{question:"What is the iterative version of merge sort?",shortAnswer:"Bottom-up merge sort that merges subarrays of size 1, 2, 4, etc.",explanation:"It avoids recursion by using nested loops.",hint:"Bottom-up.",level:"advanced",codeExample:"// iterative merge sort"},{question:"What is the space complexity of recursive merge sort?",shortAnswer:"O(n) for the array plus O(log n) for the recursion stack = O(n).",explanation:"The recursion depth is O(log n), so stack space is O(log n).",hint:"Stack space.",level:"intermediate",codeExample:"// O(n + log n) = O(n)"},{question:"What is the space complexity of iterative merge sort?",shortAnswer:"O(n) for the temporary array, but O(1) stack space.",explanation:"Iterative merge sort avoids the recursion stack.",hint:"No recursion stack.",level:"intermediate",codeExample:"// O(n) space"},{question:"Can merge sort be used for linked lists?",shortAnswer:"Yes, merge sort works well on linked lists.",explanation:"For linked lists, merge sort is O(n log n) with O(1) extra space.",hint:"Works on linked lists.",level:"advanced",codeExample:"// linked list merge sort"},{question:"Why is merge sort preferred for linked lists?",shortAnswer:"Because it doesn't require random access and uses O(1) extra space on linked lists.",explanation:"Arrays require O(n) space for merging; linked lists can be merged in place.",hint:"No random access needed.",level:"advanced",codeExample:"// O(1) space for linked lists"},{question:"What is Timsort?",shortAnswer:"A hybrid sorting algorithm that uses merge sort and insertion sort.",explanation:"Timsort is used in Java and Python; it's efficient for real-world data.",hint:"Hybrid sort.",level:"advanced",codeExample:"// Arrays.sort() uses Timsort"},{question:"What is the time complexity of Timsort?",shortAnswer:"O(n log n) worst-case, O(n) best-case (for already sorted data).",explanation:"Timsort is adaptive and fast on nearly sorted data.",hint:"Adaptive.",level:"advanced",codeExample:"// O(n log n) worst, O(n) best"},{question:"How does merge sort compare to heap sort?",shortAnswer:"Both are O(n log n), but merge sort is stable and uses O(n) space; heap sort is in-place but unstable.",explanation:"Heap sort uses O(1) space, merge sort uses O(n) space.",hint:"Stability vs space.",level:"advanced",codeExample:"// merge sort stable, heap sort in-place"},{question:"How many levels are in the merge sort recursion tree?",shortAnswer:"log₂(n) levels.",explanation:"Each level divides the array into halves, so depth is log₂(n).",hint:"log₂(n) levels.",level:"intermediate",codeExample:"// log₂(n) levels"},{question:"How much work is done at each level of merge sort?",shortAnswer:"O(n) work at each level.",explanation:"At each level, the total work of merging is O(n).",hint:"n work per level.",level:"intermediate",codeExample:"// O(n) per level"},{question:"What is the total work in merge sort?",shortAnswer:"n × log₂(n) = O(n log n).",explanation:"O(n) work per level × log₂(n) levels.",hint:"n × log n.",level:"intermediate",codeExample:"// O(n log n)"},{question:"Can merge sort be parallelized?",shortAnswer:"Yes, merge sort is easy to parallelize because the subproblems are independent.",explanation:"The two halves can be sorted in parallel.",hint:"Easy to parallelize.",level:"advanced",codeExample:"// parallel merge sort"},{question:"What is the time complexity of parallel merge sort?",shortAnswer:"O(n) with enough processors, or O(n log n / p) with p processors.",explanation:"Parallel merge sort can be significantly faster on multi-core systems.",hint:"Parallel speedup.",level:"advanced",codeExample:"// O(n) with enough processors"},{question:"What is the lower bound for comparison-based sorting?",shortAnswer:"Ω(n log n).",explanation:"Merge sort achieves this lower bound.",hint:"Optimal lower bound.",level:"advanced",codeExample:"// Ω(n log n)"},{question:"Is merge sort an in-place sorting algorithm?",shortAnswer:"No, it uses O(n) extra space for the temporary array.",explanation:"In-place merge sort is possible but complex and rarely used.",hint:"Not in-place.",level:"basic",codeExample:"// not in-place"},{question:"What is the memory usage of merge sort for an array of size n?",shortAnswer:"O(n) for the temporary array + O(log n) for recursion stack = O(n).",explanation:"The temporary array is the main memory consumer.",hint:"O(n) total.",level:"intermediate",codeExample:"// O(n) memory"},{question:"How does merge sort handle large datasets?",shortAnswer:"It works well for large datasets, but the O(n) space can be a limitation.",explanation:"For very large datasets, external merge sort is used (sorting on disk).",hint:"Works for large data.",level:"advanced",codeExample:"// external merge sort"},{question:"What is external merge sort?",shortAnswer:"A version of merge sort that sorts data that doesn't fit in memory.",explanation:"It uses disk storage and multiple passes.",hint:"Sorting on disk.",level:"advanced",codeExample:"// external sort"},{question:"What is the time complexity of external merge sort?",shortAnswer:"O(n log n) but with I/O costs, the constant factor is much larger.",explanation:"The number of passes over the data is O(log n).",hint:"I/O cost.",level:"advanced",codeExample:"// O(n log n) with I/O"},{question:"Why is merge sort considered a 'divide and conquer' algorithm?",shortAnswer:"Because it divides the problem into smaller subproblems and conquers them recursively.",explanation:"The divide step splits the array; the conquer step sorts and merges.",hint:"Divide, conquer, combine.",level:"basic",codeExample:"// divide and conquer"},{question:"What is the average-case time complexity of merge sort?",shortAnswer:"Θ(n log n) — same as worst and best.",explanation:"Merge sort is Θ(n log n) in all cases.",hint:"All cases.",level:"basic",codeExample:"// Θ(n log n)"}],O=()=>{const[s,l]=d.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 46"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Merge Sort"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Analyzing the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n log n)"})," time and ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"O(n)"})," space of recursive merge sort — the classic divide-and-conquer algorithm with guaranteed performance."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What is Recursive Merge Sort?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Merge sort"})," is a classic ",e.jsx("strong",{children:"divide-and-conquer"})," sorting algorithm that recursively divides the array into two halves, sorts each half, and then merges the sorted halves back together. It is known for its ",e.jsx("strong",{children:"guaranteed O(n log n)"})," time complexity in all cases (best, worst, average)."]}),e.jsxs("p",{children:["The recurrence relation is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = 2T(n/2) + O(n),   T(1) = O(1)"}),"This solves to ",e.jsx("strong",{children:"O(n log n)"})," time. The space complexity is ",e.jsx("strong",{children:"O(n)"}),"due to the auxiliary array used during merging."]}),e.jsx("p",{children:"Think of it like organizing a deck of cards: split the deck in half, sort each half, then merge them by comparing the top cards of each half. This ensures that the total work is n operations per level, and there are log₂(n) levels."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," How Recursive Merge Sort Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Divide",desc:"Split the array into two halves. If the array has 1 element, it's already sorted (base case).",icon:"✂️"},{step:"2. Conquer",desc:"Recursively sort each half. This creates a recursion tree of depth log₂(n).",icon:"🔄"},{step:"3. Merge",desc:"Merge the two sorted halves by comparing elements from each half and placing them in order.",icon:"🔗"},{step:"4. Return",desc:"The merged array is returned (or copied back into the original).",icon:"📤"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{case:"Best Case",time:"Θ(n log n)",space:"O(n)",example:"Even if sorted, merge sort still does all the work."},{case:"Worst Case",time:"Θ(n log n)",space:"O(n)",example:"Always guaranteed O(n log n) performance."},{case:"Average Case",time:"Θ(n log n)",space:"O(n)",example:"Consistent regardless of input distribution."}].map((r,a)=>e.jsxs("div",{className:t(i(a+3),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.case}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Recursion Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 320",className:"w-full h-auto max-h-72",role:"img","aria-label":"Merge sort recursion tree",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow46",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Recursion Tree for Merge Sort (n=8)"}),e.jsx("rect",{x:"310",y:"40",width:"180",height:"28",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"61",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"mergeSort(0,7)"}),e.jsx("text",{x:"400",y:"75",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"work: n"}),e.jsx("line",{x1:"400",y1:"68",x2:"250",y2:"85",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"400",y1:"68",x2:"550",y2:"85",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"180",y:"88",width:"140",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"250",y:"108",textAnchor:"middle",fontSize:"11",fill:"white",children:"sort(0,3)"}),e.jsx("rect",{x:"480",y:"88",width:"140",height:"26",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"550",y:"108",textAnchor:"middle",fontSize:"11",fill:"white",children:"sort(4,7)"}),e.jsx("text",{x:"400",y:"130",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"work: n/2 + n/2 = n"}),e.jsx("line",{x1:"250",y1:"114",x2:"170",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"250",y1:"114",x2:"330",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"114",x2:"470",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"550",y1:"114",x2:"630",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("rect",{x:"110",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"170",y:"151",textAnchor:"middle",fontSize:"10",fill:"white",children:"sort(0,1)"}),e.jsx("rect",{x:"270",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"330",y:"151",textAnchor:"middle",fontSize:"10",fill:"white",children:"sort(2,3)"}),e.jsx("rect",{x:"410",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"470",y:"151",textAnchor:"middle",fontSize:"10",fill:"white",children:"sort(4,5)"}),e.jsx("rect",{x:"570",y:"133",width:"120",height:"24",rx:"5",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"630",y:"151",textAnchor:"middle",fontSize:"10",fill:"white",children:"sort(6,7)"}),e.jsx("text",{x:"400",y:"175",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"work: 4 × (n/4) = n"}),e.jsx("text",{x:"400",y:"210",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"… leaves: n × 1 = n work"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Total work = n × (log₂(n) + 1) = O(n log n)"}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Space: O(n) for auxiliary array + O(log n) for stack = O(n)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Merge sort creates a recursion tree with log₂(n) levels. At each level, the total work is O(n), giving O(n log n) time. It uses O(n) space for the auxiliary array."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = 2T(n/2) + O(n),   T(1) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Two recursive calls on half the input, plus O(n) work to merge."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"By Master Theorem (Case 2): a=2, b=2, f(n)=n, log_b a = 1, f(n)=Θ(n), so T(n)=Θ(n log n)."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"The space complexity is O(n) for the auxiliary array (plus O(log n) for stack, which is dominated by O(n))."}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"Θ(n log n)"})," (all cases)"]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (auxiliary array)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Database Sorting:"})," ","Sorting large datasets in databases often uses merge sort because it's stable and guarantees O(n log n) performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"External Sorting:"})," ","When data doesn't fit in memory, merge sort is used to sort chunks on disk and then merge them."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Classroom Example:"})," ","Students in ",e.jsx("strong",{children:"Barrackpore"})," are sorting their test scores by dividing the class into two groups, sorting each group, and merging — that's merge sort!"]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Java's Sorting:"})," ","Arrays.sort() for objects uses Timsort (a hybrid of merge sort and insertion sort)."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Merge sort is stable",desc:"It preserves the relative order of equal elements, which is useful for sorting by multiple keys."},{tip:"Use insertion sort for small subarrays",desc:"Timsort (Java's sort) uses insertion sort for small subarrays to improve performance."},{tip:"Watch the space complexity",desc:"Merge sort uses O(n) extra space, which can be a problem for very large arrays."},{tip:"Prefer iterative for memory efficiency",desc:"Iterative merge sort uses less stack space than recursive (O(1) vs O(log n))."}].map((r,a)=>e.jsxs("div",{className:t(i(a+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without if (left >= right) return, the recursion never terminates."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Incorrectly implementing the merge step:"})," Off-by-one errors in the merge loop are common. Always test with small arrays first."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming merge sort is always the fastest:"})," For small arrays, insertion sort is faster. For large arrays, quicksort is often faster in practice (though merge sort has guaranteed performance)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Misunderstanding the complexity:"})," Some think merge sort is O(n) because it does O(n) work per level. But there are O(log n) levels, so total is O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not handling large arrays:"})," The O(n) space complexity means merge sort can be memory-intensive for very large arrays (e.g., > 100 million elements).",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Debangshu"})," once tried to sort an array of 50 million integers using merge sort and ran out of memory. He switched to quicksort with in-place partitioning."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use merge sort when stability is required"})," — it preserves the order of equal elements."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative merge sort"})," to avoid recursion stack overhead."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use insertion sort for small subarrays"})," (n ≤ 50) to improve performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use in-place merging when possible"})," to reduce space complexity (though rare in practice)."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrence for merge sort?","✅ Do you know the time complexity (O(n log n)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement recursive merge sort correctly?","✅ Do you understand the recursion tree for merge sort?","✅ Can you identify when to use merge sort vs other sorts?"].map((r,a)=>e.jsx("div",{className:t(i(a+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For merge sort with n=8, how many levels are there? log₂(8) = 3 levels (plus the root). Each level does n work, so total = n log n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if merge sort used a 3-way split instead of 2-way? The recurrence would be T(n) = 3T(n/3) + O(n), which still solves to O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 10,000 student records that need to be sorted. Merge sort will use about 10,000 × log₂(10,000) ≈ 140,000 comparisons. Bubble sort would use 100,000,000 comparisons. The difference is huge!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Merge Sort — O(n log n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive merge sort with recurrence T(n) = 2T(n/2) + O(n)."}),e.jsx(o,{fileModule:f,title:"MergeSortRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Merge Sort Analysis — Steps and Comparisons"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Analyzes the number of comparisons and recursion depth for merge sort."}),e.jsx(o,{fileModule:k,title:"MergeSortAnalysis.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Merge Sort Comparison — Recursive vs Iterative vs Other Sorts"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares merge sort with iterative merge sort, quicksort, and insertion sort."}),e.jsx(o,{fileModule:j,title:"MergeSortComparison.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(c,{title:"Complexity of Recursive Merge Sort — FAQs",questions:w})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Merge sort is the quintessential divide-and-conquer algorithm. I emphasize that it's the 
              'guaranteed' O(n log n) sort — it doesn't have a bad case like quicksort. The recurrence 
              T(n) = 2T(n/2) + O(n) is a classic example of the Master Theorem. I make sure students understand 
              why the space complexity is O(n) — the temporary array used during merging. Also, I highlight that 
              merge sort is stable, which is important for multi-key sorting. Have students practice both recursive 
              and iterative implementations and compare them. Finally, remind them that Timsort (used in Java) 
              is a hybrid of merge sort and insertion sort, showing the practical importance of this algorithm.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 46 · Complexity of Recursive Merge Sort · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},H=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),N=`/**\r
 * Recursive Quick Sort\r
 * Average Time Complexity: O(n log n)\r
 * Worst Time Complexity: O(n²) (when pivot is bad)\r
 * Space Complexity: O(log n) average, O(n) worst (recursion stack)\r
 */\r
public class QuickSortRecursive {\r
    private static int comparisons = 0;\r
    private static int swaps = 0;\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {10, 7, 8, 9, 1, 5};\r
        System.out.println("Original array: " + arrayToString(arr));\r
\r
        comparisons = 0;\r
        swaps = 0;\r
        callCount = 0;\r
        maxDepth = 0;\r
        quickSort(arr, 0, arr.length - 1);\r
\r
        System.out.println("Sorted array: " + arrayToString(arr));\r
        System.out.println("Number of comparisons: " + comparisons);\r
        System.out.println("Number of swaps: " + swaps);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time Complexity: O(n log n) average, O(n²) worst");\r
        System.out.println("Space Complexity: O(log n) average, O(n) worst");\r
    }\r
\r
    public static void quickSort(int[] arr, int low, int high) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (low < high) {\r
            int pivotIndex = partition(arr, low, high);\r
            quickSort(arr, low, pivotIndex - 1);\r
            quickSort(arr, pivotIndex + 1, high);\r
        }\r
        depth--;\r
    }\r
\r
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
\r
    private static int depth = 0;\r
}`,T=`import java.util.Random;\r
\r
/**\r
 * Analyzes quicksort performance with different pivot choices and input types.\r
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
    public static void quickSortRandomPivot(int[] arr, int low, int high) {\r
        if (low < high) {\r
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
}`,S=`import java.util.Random;\r
\r
/**\r
 * Compares different pivot selection strategies:\r
 * 1. First element pivot (bad for sorted data)\r
 * 2. Random pivot (good on average)\r
 * 3. Median-of-three pivot (good and consistent)\r
 */\r
public class QuickSortPivotComparison {\r
    private static int comparisons = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 10000;\r
        System.out.println("=== Pivot Selection Comparison ===");\r
        System.out.println("n = " + n);\r
        System.out.println();\r
\r
        // Generate test data: sorted array (worst-case for first-element pivot)\r
        int[] sortedArr = new int[n];\r
        for (int i = 0; i < n; i++) sortedArr[i] = i;\r
\r
        // 1. First element pivot\r
        comparisons = 0;\r
        long start = System.nanoTime();\r
        quickSortFirstPivot(sortedArr.clone(), 0, n - 1);\r
        long end = System.nanoTime();\r
        System.out.println("1. First-element pivot: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n²) on sorted data!");\r
\r
        // 2. Random pivot\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortRandomPivot(sortedArr.clone(), 0, n - 1);\r
        end = System.nanoTime();\r
        System.out.println("2. Random pivot: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n log n) expected");\r
\r
        // 3. Median-of-three pivot\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortMedianThree(sortedArr.clone(), 0, n - 1);\r
        end = System.nanoTime();\r
        System.out.println("3. Median-of-three pivot: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
        System.out.println("   O(n log n) on average");\r
\r
        // Test on random data\r
        System.out.println("\\nOn random data:");\r
        int[] randomArr = generateRandomArray(n);\r
\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortRandomPivot(randomArr.clone(), 0, n - 1);\r
        end = System.nanoTime();\r
        System.out.println("Random pivot: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
\r
        comparisons = 0;\r
        start = System.nanoTime();\r
        quickSortMedianThree(randomArr.clone(), 0, n - 1);\r
        end = System.nanoTime();\r
        System.out.println("Median-of-three: " + comparisons + " comparisons, " +\r
                           (end - start) / 1_000_000 + " ms");\r
\r
        System.out.println("\\nRandom pivot is safe and easy to implement.");\r
        System.out.println("Median-of-three gives better constant factors in practice.");\r
        System.out.println("Never use first-element pivot on sorted data!");\r
    }\r
\r
    public static int[] generateRandomArray(int n) {\r
        int[] arr = new int[n];\r
        Random rand = new Random(42);\r
        for (int i = 0; i < n; i++) arr[i] = rand.nextInt(n);\r
        return arr;\r
    }\r
\r
    // ---- First Element Pivot ----\r
    public static void quickSortFirstPivot(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int pi = partitionFirstPivot(arr, low, high);\r
            quickSortFirstPivot(arr, low, pi - 1);\r
            quickSortFirstPivot(arr, pi + 1, high);\r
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
    // ---- Random Pivot ----\r
    public static void quickSortRandomPivot(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int randIdx = low + new Random().nextInt(high - low + 1);\r
            swap(arr, randIdx, high);\r
            int pi = partitionRandomPivot(arr, low, high);\r
            quickSortRandomPivot(arr, low, pi - 1);\r
            quickSortRandomPivot(arr, pi + 1, high);\r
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
    // ---- Median-of-Three Pivot ----\r
    public static void quickSortMedianThree(int[] arr, int low, int high) {\r
        if (low < high) {\r
            int mid = low + (high - low) / 2;\r
            // Sort low, mid, high to find median\r
            if (arr[low] > arr[mid]) swap(arr, low, mid);\r
            if (arr[low] > arr[high]) swap(arr, low, high);\r
            if (arr[mid] > arr[high]) swap(arr, mid, high);\r
            // Pivot is at mid, swap with high\r
            swap(arr, mid, high);\r
            int pi = partitionRandomPivot(arr, low, high);\r
            quickSortMedianThree(arr, low, pi - 1);\r
            quickSortMedianThree(arr, pi + 1, high);\r
        }\r
    }\r
\r
    public static void swap(int[] arr, int i, int j) {\r
        int temp = arr[i];\r
        arr[i] = arr[j];\r
        arr[j] = temp;\r
    }\r
}`,A=[{question:"What is the recurrence for quicksort in the best/average case?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"Balanced partitions give two calls on half the input, plus O(n) work for partitioning.",hint:"Balanced partitions.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the recurrence for quicksort in the worst case?",shortAnswer:"T(n) = T(n-1) + O(n), T(1) = O(1)",explanation:"When the pivot is always the smallest or largest element, partitions are unbalanced.",hint:"Unbalanced partitions.",level:"intermediate",codeExample:"// T(n) = T(n-1) + n"},{question:"What is the average-case time complexity of quicksort?",shortAnswer:"O(n log n) — linearithmic time.",explanation:"With good pivot selection, quicksort divides the array into roughly equal halves.",hint:"Average case is n log n.",level:"basic",codeExample:"// quicksort average O(n log n)"},{question:"What is the worst-case time complexity of quicksort?",shortAnswer:"O(n²) — quadratic time.",explanation:"When the pivot is always the smallest or largest element, partitions are unbalanced.",hint:"Bad pivot selection.",level:"basic",codeExample:"// quicksort worst O(n²)"},{question:"What is the best-case time complexity of quicksort?",shortAnswer:"Ω(n log n) — linearithmic time.",explanation:"When the pivot always splits the array into two equal halves.",hint:"Balanced partitions.",level:"intermediate",codeExample:"// quicksort best Ω(n log n)"},{question:"What is the space complexity of quicksort?",shortAnswer:"O(log n) average, O(n) worst — due to recursion stack.",explanation:"The recursion depth is O(log n) when partitions are balanced, O(n) when unbalanced.",hint:"Recursion stack.",level:"intermediate",codeExample:"// O(log n) average, O(n) worst"},{question:"Is quicksort stable?",shortAnswer:"No, quicksort is not stable.",explanation:"Equal elements may not preserve their relative order.",hint:"Unstable.",level:"intermediate",codeExample:"// not stable"},{question:"Why does pivot choice affect quicksort performance?",shortAnswer:"A bad pivot leads to unbalanced partitions and O(n²) time.",explanation:"The pivot determines how the array is split; unbalanced splits cause many recursive calls.",hint:"Pivot decides balance.",level:"intermediate",codeExample:"// pivot matters"},{question:"What is the median-of-three pivot strategy?",shortAnswer:"Choosing the median of the first, middle, and last elements as the pivot.",explanation:"This reduces the chance of worst-case behavior.",hint:"Median of three.",level:"advanced",codeExample:"// median-of-three pivot"},{question:"How does random pivot selection help quicksort?",shortAnswer:"It eliminates the O(n²) worst-case for sorted or nearly sorted data.",explanation:"Randomizing the pivot makes the probability of worst-case behavior negligible.",hint:"Randomization.",level:"intermediate",codeExample:"// random pivot"},{question:"Why do optimized quicksorts switch to insertion sort for small subarrays?",shortAnswer:"Insertion sort has lower overhead and is faster for small n (n < 20).",explanation:"The recursive overhead of quicksort outweighs the benefits for small arrays.",hint:"Overhead reduction.",level:"advanced",codeExample:"// switch to insertion sort for n < 20"},{question:"How does quicksort compare to merge sort?",shortAnswer:"Quicksort is faster in practice but has O(n²) worst-case; merge sort is O(n log n) guaranteed but uses O(n) space.",explanation:"Quicksort is in-place and usually faster, but merge sort is stable and guaranteed.",hint:"Speed vs guarantee.",level:"intermediate",codeExample:"// quicksort vs merge sort"},{question:"What is the time complexity of quicksort on an already sorted array?",shortAnswer:"O(n²) if pivot is the first or last element; O(n log n) with random or median-of-three pivot.",explanation:"Sorted array causes unbalanced partitions with first/last pivot.",hint:"Depends on pivot.",level:"intermediate",codeExample:"// sorted array with first pivot → O(n²)"},{question:"What is the partition function in quicksort?",shortAnswer:"It rearranges the array so that all elements < pivot are on the left and all > pivot on the right.",explanation:"The partition step is O(n) and is the key to quicksort's divide-and-conquer approach.",hint:"Rearranges around pivot.",level:"basic",codeExample:"// partition(arr, low, high)"},{question:"How many recursive calls does quicksort make in the worst case?",shortAnswer:"O(n) recursive calls.",explanation:"In the worst case, each partition reduces the size by 1, leading to n recursive calls.",hint:"Unbalanced partitions.",level:"advanced",codeExample:"// O(n) recursive calls"},{question:"What is the space complexity of quicksort in the best case?",shortAnswer:"O(log n) — recursion stack depth.",explanation:"Balanced partitions lead to a recursion depth of O(log n).",hint:"Balanced partitions.",level:"advanced",codeExample:"// O(log n) depth"},{question:"What is the dual-pivot quicksort?",shortAnswer:"A variant that uses two pivots and partitions the array into three parts.",explanation:"Used in Java's Arrays.sort() for primitives; it's faster than single-pivot quicksort.",hint:"Two pivots.",level:"advanced",codeExample:"// Java's Arrays.sort() uses dual-pivot"},{question:"Can quicksort be implemented iteratively?",shortAnswer:"Yes, using an explicit stack to manage subarray ranges.",explanation:"Iterative quicksort avoids recursion depth issues.",hint:"Explicit stack.",level:"advanced",codeExample:"// iterative quicksort"},{question:"What is the space complexity of iterative quicksort?",shortAnswer:"O(n) in the worst case (for the stack) and O(log n) on average.",explanation:"The explicit stack stores subarray ranges.",hint:"Stack space.",level:"advanced",codeExample:"// O(n) worst-case stack"},{question:"Why is quicksort preferred over merge sort for in-place sorting?",shortAnswer:"Because quicksort uses O(log n) space vs merge sort's O(n) space.",explanation:"Quicksort sorts in place, making it more memory efficient.",hint:"Memory efficiency.",level:"intermediate",codeExample:"// quicksort is in-place"},{question:"What is the worst-case time complexity of quicksort with median-of-three pivot?",shortAnswer:"O(n²) — but it's extremely rare.",explanation:"Median-of-three makes worst-case much less likely but doesn't eliminate it.",hint:"Rare but possible.",level:"advanced",codeExample:"// O(n²) possible"},{question:"What is the time complexity of quicksort on random data with random pivot?",shortAnswer:"O(n log n) expected.",explanation:"Random pivot on random data gives good average-case performance.",hint:"Expected O(n log n).",level:"intermediate",codeExample:"// O(n log n)"},{question:"What is the lower bound for comparison-based sorting?",shortAnswer:"Ω(n log n).",explanation:"Quicksort achieves this lower bound on average.",hint:"Lower bound.",level:"advanced",codeExample:"// Ω(n log n)"},{question:"What is the recurrence for quicksort with random pivot?",shortAnswer:"T(n) = 2T(n/2) + O(n) on average — same as balanced case.",explanation:"Random pivot gives balanced partitions with high probability.",hint:"O(n log n).",level:"advanced",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the time complexity of quicksort on an array with all equal elements?",shortAnswer:"O(n²) with naive partition, O(n log n) with a partition that handles duplicates.",explanation:"A naive partition puts all equal elements on one side, causing O(n²).",hint:"Handles duplicates.",level:"advanced",codeExample:"// can be O(n²) or O(n log n)"},{question:"What is the time complexity of quicksort on a reverse-sorted array?",shortAnswer:"O(n²) if pivot is the first or last element; O(n log n) with random or median-of-three pivot.",explanation:"Reverse sorted also causes unbalanced partitions with first/last pivot.",hint:"Same as sorted.",level:"intermediate",codeExample:"// reverse sorted with first pivot → O(n²)"},{question:"What is the recurrence for the number of comparisons in quicksort worst case?",shortAnswer:"Comp(n) = Comp(n-1) + n, Comp(1) = 0 → O(n²).",explanation:"Each level does O(n) comparisons, with n levels.",hint:"n + (n-1) + ... + 1.",level:"advanced",codeExample:"// Comp(n) = n + (n-1) + ... + 1"},{question:"What is the recurrence for the number of comparisons in quicksort average case?",shortAnswer:"Comp(n) = 2/n * Σ_{k=0}^{n-1} Comp(k) + n → O(n log n).",explanation:"This is the average-case recurrence for quicksort.",hint:"2/n sum.",level:"advanced",codeExample:"// O(n log n)"},{question:"What is the time complexity of quicksort with a constant-time pivot selection?",shortAnswer:"O(n²) worst-case, O(n log n) average.",explanation:"Even with constant-time pivot, the worst-case remains O(n²).",hint:"Same as standard.",level:"advanced",codeExample:"// O(n²) worst"},{question:"What is the time complexity of quicksort with a median-of-medians pivot?",shortAnswer:"O(n log n) worst-case.",explanation:"Median-of-medians gives a guaranteed good pivot, achieving O(n log n) worst-case.",hint:"Guaranteed O(n log n).",level:"advanced",codeExample:"// O(n log n) worst"},{question:"What is the space complexity of quicksort with median-of-medians?",shortAnswer:"O(log n) average, O(n) worst — same as standard quicksort.",explanation:"The recursion depth is still O(log n) on average, O(n) worst.",hint:"Same.",level:"advanced",codeExample:"// O(log n) average"},{question:"What is the time complexity of quicksort on a partially sorted array?",shortAnswer:"O(n log n) with good pivot, O(n²) with bad pivot.",explanation:"Partial sortedness can cause issues with naive pivot selection.",hint:"Depends on pivot.",level:"intermediate",codeExample:"// O(n log n) with random pivot"}],q=()=>{const[s,l]=d.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 47"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursive Algorithms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Complexity of Recursive Quick Sort"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Understanding the ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n log n)"})," ","average-case and ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"O(n²)"})," worst-case complexity of quicksort — how pivot selection changes everything."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," What is Recursive Quick Sort?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Quick sort"})," is a highly efficient ",e.jsx("strong",{children:"divide-and-conquer"})," sorting algorithm. It works by selecting a ",e.jsx("strong",{children:"pivot"})," element, partitioning the array into elements less than the pivot and greater than the pivot, and recursively sorting the subarrays."]}),e.jsx("p",{children:"The recurrence relations:"}),e.jsxs("ul",{className:"list-disc pl-6 mt-2 space-y-1",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Best/Average Case:"})," T(n) = 2T(n/2) + O(n) → ",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:"O(n log n)"})]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Worst Case:"})," T(n) = T(n-1) + O(n) → ",e.jsx("span",{className:"text-red-600 dark:text-red-400 font-semibold",children:"O(n²)"})]})]}),e.jsxs("p",{children:["The space complexity is ",e.jsx("strong",{children:"O(log n)"})," for the recursion stack in the average case, and ",e.jsx("strong",{children:"O(n)"})," in the worst case."]}),e.jsx("p",{children:"Think of it like organizing books: you pick a book (pivot), put all books with shorter titles on the left and longer titles on the right. Then you repeat on each side. If you always pick the middle book, it's fast. If you always pick the smallest or largest, it's slow."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," How Recursive Quick Sort Works"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{step:"1. Choose Pivot",desc:"Select a pivot element (first, last, middle, or random).",icon:"🎯"},{step:"2. Partition",desc:"Rearrange the array so all elements < pivot are on the left, all > pivot are on the right.",icon:"📊"},{step:"3. Recurse",desc:"Recursively apply quicksort to the left and right subarrays.",icon:"🔄"},{step:"4. Combine",desc:"The array is now sorted — no explicit combine step needed.",icon:"✅"}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-emerald-600 dark:text-emerald-400",children:r.step}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Complexity Analysis"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[{case:"Best Case (Ω(n log n))",time:"Ω(n log n)",space:"O(log n)",example:"Pivot always splits array into equal halves."},{case:"Average Case (Θ(n log n))",time:"Θ(n log n)",space:"O(log n)",example:"Random pivot selection gives balanced partitions."},{case:"Worst Case (O(n²))",time:"O(n²)",space:"O(n)",example:"Pivot always the smallest or largest (sorted array with bad pivot)."}].map((r,a)=>e.jsxs("div",{className:t(i(a+3),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-400/10","hover:scale-[1.01] hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsx("h3",{className:"font-bold text-gray-800 dark:text-gray-100",children:r.case}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Time: ",e.jsx("span",{className:"font-semibold",children:r.time})]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-semibold",children:r.space})]}),e.jsx("p",{className:"text-sm font-mono text-emerald-600 dark:text-emerald-400 mt-2",children:r.example})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Visual Intuition: Quick Sort Recursion"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Quick sort recursion",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow47",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Quick Sort Recursion (Balanced = O(n log n), Unbalanced = O(n²))"}),e.jsx("text",{x:"150",y:"45",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Balanced: O(n log n)"}),e.jsx("circle",{cx:"150",cy:"65",r:"12",fill:"#34d399"}),e.jsx("line",{x1:"150",y1:"77",x2:"130",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"150",y1:"77",x2:"170",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"130",cy:"105",r:"10",fill:"#34d399",opacity:"0.8"}),e.jsx("circle",{cx:"170",cy:"105",r:"10",fill:"#34d399",opacity:"0.8"}),e.jsx("line",{x1:"130",y1:"115",x2:"120",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"130",y1:"115",x2:"140",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"170",y1:"115",x2:"160",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("line",{x1:"170",y1:"115",x2:"180",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"120",cy:"140",r:"8",fill:"#34d399",opacity:"0.7"}),e.jsx("circle",{cx:"140",cy:"140",r:"8",fill:"#34d399",opacity:"0.7"}),e.jsx("circle",{cx:"160",cy:"140",r:"8",fill:"#34d399",opacity:"0.7"}),e.jsx("circle",{cx:"180",cy:"140",r:"8",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"150",y:"175",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Depth ~3"}),e.jsx("text",{x:"650",y:"45",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Unbalanced: O(n²)"}),e.jsx("circle",{cx:"650",cy:"65",r:"12",fill:"#f87171"}),e.jsx("line",{x1:"650",y1:"77",x2:"650",y2:"95",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"105",r:"10",fill:"#f87171",opacity:"0.8"}),e.jsx("line",{x1:"650",y1:"115",x2:"650",y2:"130",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"140",r:"8",fill:"#f87171",opacity:"0.7"}),e.jsx("line",{x1:"650",y1:"148",x2:"650",y2:"160",stroke:"#6b7280",strokeWidth:"1.5"}),e.jsx("circle",{cx:"650",cy:"170",r:"7",fill:"#f87171",opacity:"0.6"}),e.jsx("text",{x:"650",y:"200",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"Depth ~n"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Balanced tree → O(log n) stack space. Unbalanced tree → O(n) stack space."}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Time depends on pivot choice: O(n log n) balanced, O(n²) unbalanced."})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Quick sort's performance depends on the pivot choice. Balanced partitions give O(n log n) time; unbalanced partitions give O(n²) time."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-emerald-50/60 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Best/Average Case"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = 2T(n/2) + O(n),   T(1) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Balanced partitions → ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n log n)"})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(log n)"})]})]}),e.jsxs("div",{className:"bg-red-50/60 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("p",{className:"font-semibold text-red-600 dark:text-red-400",children:"Worst Case"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(n),   T(1) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Unbalanced partitions → ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(n²)"})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Space: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(n)"})]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Database Sorting:"})," ","Many database systems use quicksort for in-memory sorting because of its speed on average."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Java's Sorting:"})," ","Arrays.sort() for primitives uses Dual-Pivot QuickSort (an optimized quicksort)."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Classroom Example:"})," ","Students in ",e.jsx("strong",{children:"Barrackpore"})," are sorting exam scores by picking a middle score and placing lower scores on the left, higher on the right — that's quicksort!"]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Search Engines:"})," ","Sorting search results by relevance often uses quicksort-like algorithms."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use random pivot",desc:"Random pivot selection eliminates the O(n²) worst-case for sorted data."},{tip:"Use median-of-three",desc:"Choosing the median of first, middle, and last elements improves performance."},{tip:"Switch to insertion sort for small subarrays",desc:"For n < 50, insertion sort is faster due to lower overhead."},{tip:"Quicksort is in-place",desc:"It uses O(log n) extra space for recursion, not O(n) like merge sort."}].map((r,a)=>e.jsxs("div",{className:t(i(a+6),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700"),children:[e.jsxs("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Choosing a bad pivot:"})," If you always choose the first or last element, a sorted array becomes O(n²). Always use random or median-of-three pivot."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Off-by-one errors in partition:"})," The partition function is tricky; off-by-one errors are common. Test with small arrays."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Quicksort must stop when the subarray size ≤ 1."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Overlooking that quicksort is unstable:"})," Equal elements may not maintain their relative order. Use merge sort if stability is required."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using quicksort on very small arrays:"})," For small subarrays (n &lt 20), insertion sort is often faster. Many optimized implementations switch to insertion sort.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once used quicksort on an already sorted array with first-element pivot and got O(n²) time. She learned to use random pivot."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use random pivot"})," to avoid worst-case O(n²) behavior."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use median-of-three pivot"})," for better average performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Switch to insertion sort"})," for subarrays with size &lt 20 for better performance."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative quicksort"})," to avoid recursion depth issues for very large arrays."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you write the recurrences for quicksort (best and worst)?","✅ Do you know the average (O(n log n)) and worst (O(n²)) complexity?","✅ Can you implement recursive quicksort correctly?","✅ Do you understand why the pivot choice matters?","✅ Can you identify the space complexity (O(log n) average)?","✅ Do you know when to use quicksort vs merge sort?"].map((r,a)=>e.jsx("div",{className:t(i(a+10),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For a sorted array with the first element as pivot, how many partitions are needed? n partitions → O(n²). With a random pivot, it becomes O(n log n)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you use median-of-three pivot selection? How does it affect the worst-case performance?"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 10,000 student records. Quicksort with random pivot will sort them in about 10,000 × log₂(10,000) ≈ 140,000 operations, but with a bad pivot, it could be 100,000,000 operations. Pivot choice matters!"]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Recursive Quick Sort — O(n log n) Average, O(n²) Worst"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Standard recursive quicksort with last-element pivot."}),e.jsx(o,{fileModule:N,title:"QuickSortRecursive.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Quick Sort Analysis — Best vs Worst Case"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares quicksort performance with different pivot choices and input types."}),e.jsx(o,{fileModule:T,title:"QuickSortAnalysis.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Pivot Comparison — First vs Random vs Median-of-Three"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Compares different pivot selection strategies and their impact on performance."}),e.jsx(o,{fileModule:S,title:"QuickSortPivotComparison.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(c,{title:"Complexity of Recursive Quick Sort — FAQs",questions:A})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Quicksort is the fastest comparison-based sort in practice, but its worst-case O(n²) complexity 
              makes it a fascinating study. I emphasize to students that the pivot choice is critical — 
              "random pivot selection effectively eliminates the worst-case behavior in practice. 
              The recurrence for quicksort is a great example of how input distribution affects complexity: 
              balanced partitions give O(n log n), unbalanced give O(n²). I also highlight that quicksort 
              is in-place (O(log n) space) which makes it more memory-efficient than merge sort. 
              Have students compare quicksort with merge sort on different input types to see the differences. 
              Finally, remind them that Java's 'Arrays.sort()' uses a dual-pivot quicksort for primitives, 
              showing the practical importance of this algorithm.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 47 · Complexity of Recursive Quick Sort · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Linear Recursion: Factorial\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 */\r
public class FactorialLinear {\r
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
        System.out.println("Linear Recursion: Factorial");\r
        System.out.println(n + "! = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Show call count for different n\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            factorial(i);\r
            System.out.println("factorial(" + i + ") → " + callCount + " calls, depth=" + maxDepth);\r
        }\r
        System.out.println("Depth = n, so space is O(n).");\r
        System.out.println("For n=10,000, recursion depth = 10,000 → may cause stack overflow.");\r
        System.out.println("Consider iteration for large n.");\r
    }\r
\r
    public static long factorial(int n) {\r
        callCount++;\r
        depth++;\r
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
}`,E=`/**\r
 * Linear Recursion: Sum of 1..n\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 */\r
public class SumLinear {\r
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
        System.out.println("Linear Recursion: Sum of 1.." + n);\r
        System.out.println("Sum = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
        System.out.println("Expected sum: " + n * (n + 1) / 2);\r
\r
        // Show call counts\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            sum(i);\r
            System.out.println("sum(" + i + ") → " + callCount + " calls, depth=" + maxDepth);\r
        }\r
        System.out.println("Depth = n, so space is O(n).");\r
        System.out.println("The iterative version would use O(1) space.");\r
    }\r
\r
    public static int sum(int n) {\r
        callCount++;\r
        depth++;\r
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
}`,W=`/**\r
 * Linear Recursion: Sum of Array Elements\r
 * Recurrence: T(n) = T(n-1) + O(1), T(0) = O(1)\r
 * Time Complexity: O(n)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 */\r
public class ArraySumLinear {\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int[] arr = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        int result = arraySum(arr, arr.length - 1);\r
\r
        System.out.println("Linear Recursion: Array Sum");\r
        System.out.println("Array: " + java.util.Arrays.toString(arr));\r
        System.out.println("Sum = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(n)");\r
\r
        // Show for different array sizes\r
        System.out.println("\\nCall counts for different array sizes:");\r
        for (int n = 1; n <= 10; n++) {\r
            int[] testArr = new int[n];\r
            for (int i = 0; i < n; i++) testArr[i] = i + 1;\r
            callCount = 0;\r
            maxDepth = 0;\r
            arraySum(testArr, n - 1);\r
            System.out.println("n=" + n + " → " + callCount + " calls, depth=" + maxDepth);\r
        }\r
        System.out.println("Depth = n, so space is O(n).");\r
    }\r
\r
    public static int arraySum(int[] arr, int index) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: empty array\r
        if (index < 0) {\r
            depth--;\r
            return 0;\r
        }\r
\r
        // Recursive case: T(n) = T(n-1) + O(1)\r
        int result = arr[index] + arraySum(arr, index - 1);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,R=[{question:"What is linear recursion?",shortAnswer:"A recursive function that makes at most one recursive call per invocation.",explanation:"The calls form a linear chain, not a branching tree.",hint:"One call per level.",level:"basic",codeExample:"// factorial: T(n) = T(n-1) + O(1)"},{question:"What is the recurrence for linear recursion?",shortAnswer:"T(n) = T(n-1) + O(1), T(0) = O(1)",explanation:"Each call does constant work and makes one call on n-1.",hint:"T(n) = T(n-1) + 1.",level:"basic",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the time complexity of linear recursion?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = T(n-1) + O(1) solves to O(n).",hint:"Linear.",level:"basic",codeExample:"// O(n)"},{question:"What is the space complexity of linear recursion?",shortAnswer:"O(n) — due to the recursion stack.",explanation:"The recursion depth is n, so O(n) stack space is used.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is an example of linear recursion?",shortAnswer:"Factorial, sum of 1..n, array sum.",explanation:"These functions make one recursive call per level.",hint:"Factorial.",level:"basic",codeExample:"// factorial(n) = n * factorial(n-1)"},{question:"What is the base case for linear recursion?",shortAnswer:"The smallest input where recursion stops, usually n=0 or n=1.",explanation:"Without a base case, the recursion never terminates.",hint:"n=0 or n=1.",level:"basic",codeExample:"// if (n <= 1) return 1;"},{question:"How many recursive calls are made for factorial(n)?",shortAnswer:"n + 1 calls (including the base case).",explanation:"factorial(n) calls factorial(n-1), ... down to factorial(0).",hint:"n+1 calls.",level:"basic",codeExample:"// n + 1 calls"},{question:"What is the maximum recursion depth for linear recursion?",shortAnswer:"n — the depth is equal to the input size.",explanation:"Each call goes one level deeper until the base case.",hint:"Depth = n.",level:"basic",codeExample:"// depth = n"},{question:"Can linear recursion cause a stack overflow?",shortAnswer:"Yes, for large n (e.g., n > 10,000 in Java).",explanation:"The recursion depth is n, which can exceed the stack size limit.",hint:"Large n.",level:"intermediate",codeExample:"// StackOverflowError for large n"},{question:"How can you avoid stack overflow in linear recursion?",shortAnswer:"Use iteration instead of recursion.",explanation:"Iterative solutions use O(1) space and avoid the call stack.",hint:"Iteration.",level:"intermediate",codeExample:"// for loop"},{question:"What is the time complexity of iterative factorial?",shortAnswer:"O(n) — linear time, same as recursive.",explanation:"The loop runs n times, but space is O(1).",hint:"O(n) time.",level:"basic",codeExample:"// O(n) time"},{question:"What is the space complexity of iterative factorial?",shortAnswer:"O(1) — constant space.",explanation:"Iterative version uses only a few variables.",hint:"No stack.",level:"basic",codeExample:"// O(1) space"},{question:"What is the recurrence for tail-recursive linear recursion?",shortAnswer:"T(n) = T(n-1) + O(1) — same as regular.",explanation:"The recurrence is the same; the implementation differs.",hint:"Same recurrence.",level:"intermediate",codeExample:"// T(n) = T(n-1) + 1"},{question:"What is the space complexity of tail-recursive linear recursion with TCO?",shortAnswer:"O(1) with Tail Call Optimization.",explanation:"TCO reuses the stack frame, eliminating O(n) space.",hint:"O(1) with TCO.",level:"advanced",codeExample:"// O(1) with TCO"},{question:"Does Java support Tail Call Optimization?",shortAnswer:"No, Java does not support TCO.",explanation:"Java compilers do not optimize tail recursion.",hint:"Not in Java.",level:"advanced",codeExample:"// No TCO in Java"},{question:"What is the space complexity of tail-recursive linear recursion in Java?",shortAnswer:"O(n) — because Java doesn't support TCO.",explanation:"Even with tail recursion, Java still uses O(n) stack space.",hint:"O(n) in Java.",level:"advanced",codeExample:"// O(n) in Java"},{question:"What is the difference between linear recursion and binary recursion?",shortAnswer:"Linear has one call per level; binary has two calls per level.",explanation:"Linear forms a chain; binary forms a tree.",hint:"One vs two calls.",level:"intermediate",codeExample:"// linear: T(n) = T(n-1) + O(1), binary: T(n) = T(n-1) + T(n-2) + O(1)"},{question:"What is the time complexity of linear recursion vs binary recursion?",shortAnswer:"Linear is O(n); binary (like Fibonacci) is O(2ⁿ).",explanation:"Linear recursion has one branch; binary recursion branches exponentially.",hint:"O(n) vs O(2ⁿ).",level:"intermediate",codeExample:"// linear O(n), binary O(2ⁿ)"},{question:"What is the space complexity of linear recursion vs binary recursion?",shortAnswer:"Both are O(n) for the recursion stack.",explanation:"The depth is n for both in the worst case.",hint:"Both O(n).",level:"intermediate",codeExample:"// both O(n) space"},{question:"Can linear recursion be used to reverse a string?",shortAnswer:"Yes, by recursively reversing the substring and appending the first character.",explanation:"The recurrence is T(n) = T(n-1) + O(n) if using substring.",hint:"String reversal.",level:"intermediate",codeExample:"// reverse(s) = reverse(s.substring(1)) + s.charAt(0)"},{question:"What is the recurrence for linear recursion with O(n) work per call?",shortAnswer:"T(n) = T(n-1) + O(n), T(0) = O(1) → O(n²).",explanation:"If each call does O(n) work, the total is O(n²).",hint:"O(n²).",level:"advanced",codeExample:"// T(n) = T(n-1) + n → O(n²)"},{question:"What is an example of linear recursion with O(n) work per call?",shortAnswer:"String reversal using substring and concatenation.",explanation:"Each call creates a new substring of size O(n).",hint:"String reversal.",level:"advanced",codeExample:"// reverse(s) = reverse(s.substring(1)) + s.charAt(0)"},{question:"What is the time complexity of string reversal using linear recursion?",shortAnswer:"O(n²) if using substring; O(n) if using character array.",explanation:"Substring creates new strings, leading to O(n²) time.",hint:"O(n²) with substring.",level:"advanced",codeExample:"// O(n²) with substring"},{question:"How can linear recursion be used to count digits in a number?",shortAnswer:"By dividing the number by 10 each call: countDigits(n) = 1 + countDigits(n/10).",explanation:"The recurrence is T(n) = T(n/10) + O(1) → O(log n).",hint:"Divide by 10.",level:"intermediate",codeExample:"// T(n) = T(n/10) + 1 → O(log n)"},{question:"What is the time complexity of counting digits recursively?",shortAnswer:"O(log n) — logarithmic time.",explanation:"Each call divides the number by 10, so the number of calls is log₁₀(n).",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the space complexity of counting digits recursively?",shortAnswer:"O(log n) — recursion stack depth = number of digits.",explanation:"The depth is the number of digits, which is O(log n).",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n) space"},{question:"Is counting digits recursively considered linear recursion?",shortAnswer:"Yes, because it makes one recursive call per level.",explanation:"Even though the reduction is by factor 10, it's still one call per level.",hint:"One call per level.",level:"intermediate",codeExample:"// linear recursion with n/10 reduction"},{question:"What is the recurrence for linear recursion with reduction by 2?",shortAnswer:"T(n) = T(n/2) + O(1) → O(log n).",explanation:"When the input is divided by 2 each call, the number of calls is log₂(n).",hint:"O(log n).",level:"intermediate",codeExample:"// T(n) = T(n/2) + 1 → O(log n)"},{question:"What is the time complexity of linear recursion with reduction by 2?",shortAnswer:"O(log n) — logarithmic time.",explanation:"The number of recursive calls is log₂(n).",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n)"},{question:"What is the space complexity of linear recursion with reduction by 2?",shortAnswer:"O(log n) — recursion stack depth = log₂(n).",explanation:"The depth is logarithmic.",hint:"O(log n).",level:"intermediate",codeExample:"// O(log n) space"},{question:"When should you use linear recursion?",shortAnswer:"When the problem naturally has a recursive structure and n is small.",explanation:"Linear recursion is elegant but uses O(n) space. Use iteration for large n.",hint:"Small n.",level:"basic",codeExample:"// Use for small n"},{question:"When should you use iteration instead of linear recursion?",shortAnswer:"When n is large or when O(1) space is required.",explanation:"Iteration avoids the recursion stack and is more memory-efficient.",hint:"Large n.",level:"basic",codeExample:"// Use iteration for large n"}],B=()=>{const[s,l]=d.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 48"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursion Patterns"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Linear Recursion"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Understanding ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"linear recursion"})," — the simplest recursive pattern where each call makes at most one recursive call, forming a chain of",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:" O(n)"})," time and space."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Linear Recursion?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Linear recursion"})," is the simplest form of recursion where a function makes",e.jsx("strong",{children:"at most one recursive call"})," per invocation. The recursive calls form a",e.jsx("strong",{children:"linear chain"})," — like a linked list — rather than a branching tree."]}),e.jsxs("p",{children:["The recurrence for linear recursion is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = T(n-1) + O(1),   T(0) = O(1)"}),"This gives ",e.jsx("strong",{children:"O(n)"})," time and ",e.jsx("strong",{children:"O(n)"})," space (due to the recursion stack)."]}),e.jsxs("p",{children:["Classic examples include ",e.jsx("strong",{children:"factorial"}),", ",e.jsx("strong",{children:"sum of n numbers"}),", and",e.jsx("strong",{children:"array sum"}),". These algorithms are simple, elegant, but use O(n) stack space — a trade-off to be aware of."]}),e.jsx("p",{children:"Think of it like a chain of students passing a message: the first student tells the next, who tells the next, and so on. Each student is a recursive call. The message travels in a straight line — that's linear recursion."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Key Characteristics"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"🔗",title:"Single Recursive Call",desc:"Each function call makes exactly one recursive call (or zero in the base case)."},{icon:"📏",title:"Linear Chain",desc:"The recursion forms a straight line, not a branching tree."},{icon:"⏱️",title:"O(n) Time",desc:"The number of recursive calls is proportional to the input size n."},{icon:"💾",title:"O(n) Space",desc:"The recursion stack depth is n, so space is O(n)."}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Examples"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"Algorithm"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Recurrence"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Time"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Space"})]})}),e.jsx("tbody",{children:[["Factorial","T(n) = T(n-1) + O(1)","O(n)","O(n)"],["Sum of 1..n","T(n) = T(n-1) + O(1)","O(n)","O(n)"],["Array Sum","T(n) = T(n-1) + O(1)","O(n)","O(n)"],["String Length","T(n) = T(n-1) + O(1)","O(n)","O(n)"],["Print 1..n","T(n) = T(n-1) + O(1)","O(n)","O(n)"],["Count Digits","T(n) = T(n/10) + O(1)","O(log n)","O(log n)"]].map(([r,a,m,x],p)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-100",children:r}),e.jsx("td",{className:"px-4 py-2 font-mono text-indigo-600 dark:text-indigo-400",children:a}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:m}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:x})]},p))})]})})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: The Linear Chain"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 250",className:"w-full h-auto max-h-56",role:"img","aria-label":"Linear recursion chain",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow48",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Linear Recursion: A Chain of Calls (n=5)"}),e.jsx("rect",{x:"320",y:"40",width:"160",height:"30",rx:"6",fill:"#818cf8",opacity:"0.8"}),e.jsx("text",{x:"400",y:"62",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"call(n)"}),e.jsx("line",{x1:"400",y1:"70",x2:"400",y2:"90",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow48)"}),e.jsx("rect",{x:"320",y:"95",width:"160",height:"30",rx:"6",fill:"#34d399",opacity:"0.7"}),e.jsx("text",{x:"400",y:"117",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"call(n-1)"}),e.jsx("line",{x1:"400",y1:"125",x2:"400",y2:"145",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow48)"}),e.jsx("rect",{x:"320",y:"150",width:"160",height:"30",rx:"6",fill:"#f472b6",opacity:"0.6"}),e.jsx("text",{x:"400",y:"172",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"call(n-2)"}),e.jsx("line",{x1:"400",y1:"180",x2:"400",y2:"200",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow48)"}),e.jsx("rect",{x:"320",y:"205",width:"160",height:"30",rx:"6",fill:"#fbbf24",opacity:"0.5"}),e.jsx("text",{x:"400",y:"227",textAnchor:"middle",fontSize:"12",fill:"white",fontWeight:"bold",children:"... base case"}),e.jsx("text",{x:"400",y:"260",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Depth = n calls → O(n) time and O(n) space"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Linear recursion creates a chain of n calls. The depth is n, so both time and space are O(n)."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relation"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700",children:[e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + O(1),   T(0) = O(1)"}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:"Each call does O(1) work and makes one recursive call on n-1."}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-1",children:"Solving: T(n) = T(n-1) + 1 = T(n-2) + 2 = ... = T(0) + n = O(n)"}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-2",children:["Time Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})]}),e.jsxs("p",{className:"text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400",children:["Space Complexity: ",e.jsx("span",{className:"font-mono",children:"O(n)"})," (recursion stack)"]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Chain of Command:"})," ","A message passes from CEO to VP to Director to Manager to Employee — each person tells the next. That's linear recursion."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Counting Steps:"})," ","A child counting stairs by counting the first step and then asking someone else to count the rest."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," is counting the number of books on a shelf. He counts the first book and asks ",e.jsx("strong",{children:"Tuhina"})," to count the rest recursively. That's linear recursion."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Recursive File Traversal:"})," ","In a single-path directory (no branching), traversing files is linear recursion."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use iteration for large n",desc:"Linear recursion uses O(n) stack space, which can cause stack overflow for large n."},{tip:"Consider tail recursion",desc:"Tail-recursive linear recursion can be optimized by the compiler to O(1) space."},{tip:"Always define the base case",desc:"The base case (usually n=0 or n=1) is essential for termination."},{tip:"Understand the stack cost",desc:"Each recursive call consumes stack memory. For n=10,000+, this can be significant."}].map((r,a)=>e.jsxs("div",{className:t(i(a+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Without a base case, the recursion never terminates, causing a stack overflow."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the stack space:"}),` Many beginners think linear recursion is O(1) space because it's "just a chain." In reality, it uses O(n) stack space.`]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Using recursion for large n:"})," For n > 10,000, recursion can cause stack overflow. Use iteration instead."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing linear recursion with divide-and-conquer:"})," Linear recursion has one call per level; divide-and-conquer has multiple calls."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not recognizing the O(n) time complexity:"})," Linear recursion is O(n), not O(log n) or O(1).",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once analyzed factorial as O(1) because she forgot to count the recursive calls. She learned to count the number of levels."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iteration for large n"})," — it's O(n) time and O(1) space."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use tail recursion when possible"})," to enable compiler optimization."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Always document the recurrence"})," in comments to explain the complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Test with small values"})," to verify the recursion works correctly."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you identify linear recursion in code?","✅ Do you know the recurrence (T(n) = T(n-1) + O(1))?","✅ Do you know the time complexity (O(n)) and why?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement linear recursion correctly with a base case?","✅ Can you recognize when to use iteration instead?"].map((r,a)=>e.jsx("div",{className:t(i(a+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," How many recursive calls are made for factorial(5)? That's n+1 calls (including the base case). That's O(n) time and O(n) space."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you implement factorial iteratively? The space complexity becomes O(1). That's a big improvement for large n."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has 10,000 students. A linear recursion to count them would use 10,000 stack frames — which could cause a stack overflow. An iterative loop would be safer."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Factorial — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Classic linear recursion with recurrence T(n) = T(n-1) + O(1)."}),e.jsx(o,{fileModule:C,title:"FactorialLinear.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Sum of 1..n — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Linear recursive sum with recurrence T(n) = T(n-1) + O(1)."}),e.jsx(o,{fileModule:E,title:"SumLinear.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Array Sum — O(n) Time, O(n) Space"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Linear recursive array sum with recurrence T(n) = T(n-1) + O(1)."}),e.jsx(o,{fileModule:W,title:"ArraySumLinear.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(c,{title:"Linear Recursion — FAQs",questions:R})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Linear recursion is the foundation of understanding recursion. I emphasize that it's the simplest 
              form — one call per level, forming a chain. The recurrence T(n) = T(n-1) + O(1) is the most basic 
              recurrence, and it's essential to master before moving to more complex forms. Students often 
              forget the space complexity — they think it's O(1) because the code looks simple. I always 
              remind them that the call stack is not free. Also, I highlight the trade-off: recursion is 
              elegant and easy to write, but iteration is more memory-efficient. Use linear recursion for 
              small n or when readability is more important than memory efficiency.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 48 · Linear Recursion · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},J=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),z=`/**\r
 * Binary Recursion: Naive Fibonacci\r
 * Recurrence: T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)\r
 * Time Complexity: O(2ⁿ) — exponential (overlapping subproblems)\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 * \r
 * This is the classic example of binary recursion with overlapping subproblems.\r
 * Memoization can reduce this to O(n) time.\r
 */\r
public class FibonacciBinary {\r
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
        System.out.println("Binary Recursion: Naive Fibonacci");\r
        System.out.println("fib(" + n + ") = " + result);\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show the explosion\r
        System.out.println("\\nCall counts for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            callCount = 0;\r
            maxDepth = 0;\r
            fib(i);\r
            System.out.println("fib(" + i + ") → " + callCount + " calls");\r
        }\r
        System.out.println("For n=10, 2^10 = 1024, calls = " + callCount);\r
        System.out.println("For n=40, calls ≈ 2^40 = 1.1×10^12 — impossible!");\r
        System.out.println("This is why naive Fibonacci is O(2ⁿ) and impractical.");\r
        System.out.println("Memoization reduces this to O(n).");\r
    }\r
\r
    public static long fib(int n) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base cases\r
        if (n <= 1) {\r
            depth--;\r
            return n;\r
        }\r
\r
        // Binary recursion: two calls\r
        long result = fib(n - 1) + fib(n - 2);\r
        depth--;\r
        return result;\r
    }\r
\r
    private static int depth = 0;\r
}`,D=`/**\r
 * Binary Recursion: Tree Traversal\r
 * Recurrence: T(n) = 2T(n/2) + O(1), T(1) = O(1)\r
 * Time Complexity: O(n) — linear (non-overlapping subproblems)\r
 * Space Complexity: O(log n) — recursion stack depth = height of tree\r
 * \r
 * This is binary recursion without overlapping subproblems.\r
 * Each node is visited exactly once.\r
 */\r
public class TreeTraversalBinary {\r
    static class Node {\r
        int data;\r
        Node left, right;\r
        Node(int data) {\r
            this.data = data;\r
            left = right = null;\r
        }\r
    }\r
\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
    private static int visitCount = 0;\r
\r
    public static void main(String[] args) {\r
        Node root = buildTree();\r
\r
        callCount = 0;\r
        maxDepth = 0;\r
        visitCount = 0;\r
        inorder(root);\r
\r
        System.out.println("Binary Recursion: Tree Traversal");\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Number of nodes visited: " + visitCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(n), Space: O(log n) (balanced tree)");\r
\r
        // Show for a larger tree\r
        System.out.println("\\nFor a balanced tree with n nodes:");\r
        int n = 15;\r
        Node bigTree = buildBalancedTree(1, n);\r
        callCount = 0;\r
        maxDepth = 0;\r
        visitCount = 0;\r
        inorder(bigTree);\r
        System.out.println("n=" + n + " → " + visitCount + " visits, depth=" + maxDepth);\r
        System.out.println("Expected depth: log₂(" + n + ") ≈ " + (int)(Math.log(n)/Math.log(2)));\r
        System.out.println("Time is O(n) because each node is visited once.");\r
        System.out.println("Unlike Fibonacci, there are no overlapping subproblems.");\r
    }\r
\r
    public static Node buildTree() {\r
        Node root = new Node(1);\r
        root.left = new Node(2);\r
        root.right = new Node(3);\r
        root.left.left = new Node(4);\r
        root.left.right = new Node(5);\r
        root.right.left = new Node(6);\r
        root.right.right = new Node(7);\r
        return root;\r
    }\r
\r
    public static Node buildBalancedTree(int start, int end) {\r
        if (start > end) return null;\r
        int mid = start + (end - start) / 2;\r
        Node node = new Node(mid);\r
        node.left = buildBalancedTree(start, mid - 1);\r
        node.right = buildBalancedTree(mid + 1, end);\r
        return node;\r
    }\r
\r
    public static void inorder(Node node) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        if (node == null) {\r
            depth--;\r
            return;\r
        }\r
\r
        // Binary recursion: two calls\r
        inorder(node.left);\r
        visitCount++;\r
        inorder(node.right);\r
        depth--;\r
    }\r
}`,M=`/**\r
 * Binary Recursion: Tower of Hanoi\r
 * Recurrence: T(n) = 2T(n-1) + O(1), T(1) = O(1)\r
 * Time Complexity: O(2ⁿ) — exponential\r
 * Space Complexity: O(n) — recursion stack depth = n\r
 * \r
 * This is binary recursion where each call makes two calls on n-1.\r
 * The number of moves is exactly 2ⁿ - 1.\r
 */\r
public class HanoiBinary {\r
    private static int moveCount = 0;\r
    private static int callCount = 0;\r
    private static int maxDepth = 0;\r
\r
    public static void main(String[] args) {\r
        int n = 4;\r
\r
        System.out.println("Binary Recursion: Tower of Hanoi");\r
        System.out.println("Number of disks: " + n);\r
        System.out.println("Solving Tower of Hanoi...\\n");\r
\r
        moveCount = 0;\r
        callCount = 0;\r
        maxDepth = 0;\r
        hanoi(n, 'A', 'C', 'B');\r
\r
        System.out.println("\\nTotal moves: " + moveCount);\r
        System.out.println("Expected moves: " + ((1 << n) - 1) + " (2^" + n + " - 1)");\r
        System.out.println("Number of recursive calls: " + callCount);\r
        System.out.println("Maximum recursion depth: " + maxDepth);\r
        System.out.println("Time: O(2ⁿ), Space: O(n)");\r
\r
        // Show growth\r
        System.out.println("\\nMoves for different n:");\r
        for (int i = 1; i <= 10; i++) {\r
            moveCount = 0;\r
            hanoi(i, 'A', 'C', 'B');\r
            System.out.println("n=" + i + " → " + moveCount + " moves");\r
        }\r
        System.out.println("\\nFor n=64, moves = 2^64 - 1 ≈ 1.84×10^19 moves.");\r
        System.out.println("Even at 1 billion moves/second, it would take over 580 years!");\r
        System.out.println("This is why Tower of Hanoi is O(2ⁿ) — exponential time.");\r
    }\r
\r
    public static void hanoi(int n, char source, char target, char auxiliary) {\r
        callCount++;\r
        depth++;\r
        if (depth > maxDepth) maxDepth = depth;\r
\r
        // Base case: one disk\r
        if (n == 1) {\r
            moveCount++;\r
            // Uncomment to see moves:\r
            // System.out.println("  Move disk 1 from " + source + " to " + target);\r
            depth--;\r
            return;\r
        }\r
\r
        // Binary recursion: two calls\r
        hanoi(n - 1, source, auxiliary, target);\r
        moveCount++;\r
        // System.out.println("  Move disk " + n + " from " + source + " to " + target);\r
        hanoi(n - 1, auxiliary, target, source);\r
        depth--;\r
    }\r
\r
    private static int depth = 0;\r
}`,I=[{question:"What is binary recursion?",shortAnswer:"A recursive function that makes two recursive calls per invocation.",explanation:"The calls form a binary tree structure.",hint:"Two calls per level.",level:"basic",codeExample:"// fib(n) = fib(n-1) + fib(n-2)"},{question:"What are the two types of binary recursion?",shortAnswer:"Overlapping subproblems (exponential) and non-overlapping subproblems (linear).",explanation:"Fibonacci has overlapping subproblems (O(2ⁿ)); tree traversal has non-overlapping (O(n)).",hint:"Overlapping vs non-overlapping.",level:"intermediate",codeExample:"// Fibonacci: overlapping, Tree traversal: non-overlapping"},{question:"What is the recurrence for binary recursion with overlapping subproblems?",shortAnswer:"T(n) = T(n-1) + T(n-2) + O(1), T(0)=T(1)=O(1)",explanation:"This is the Fibonacci recurrence.",hint:"T(n) = T(n-1) + T(n-2) + 1.",level:"intermediate",codeExample:"// T(n) = T(n-1) + T(n-2) + 1"},{question:"What is the time complexity of binary recursion with overlapping subproblems?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"The recurrence T(n) = T(n-1) + T(n-2) + O(1) solves to O(2ⁿ).",hint:"Exponential.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the recurrence for binary recursion without overlapping subproblems?",shortAnswer:"T(n) = 2T(n/2) + O(1), T(1) = O(1)",explanation:"This is the tree traversal recurrence.",hint:"2T(n/2) + 1.",level:"intermediate",codeExample:"// T(n) = 2T(n/2) + 1"},{question:"What is the time complexity of binary recursion without overlapping subproblems?",shortAnswer:"O(n) — linear time.",explanation:"The recurrence T(n) = 2T(n/2) + O(1) solves to O(n).",hint:"Linear.",level:"intermediate",codeExample:"// O(n)"},{question:"What is the space complexity of binary recursion?",shortAnswer:"O(n) — due to the recursion stack.",explanation:"The recursion depth is n in the worst case.",hint:"Depth = n.",level:"basic",codeExample:"// O(n) space"},{question:"What is an example of binary recursion with overlapping subproblems?",shortAnswer:"Naive Fibonacci.",explanation:"Fib(n) calls fib(n-1) and fib(n-2), repeating the same subproblems.",hint:"Fibonacci.",level:"basic",codeExample:"// fib(n) = fib(n-1) + fib(n-2)"},{question:"What is an example of binary recursion without overlapping subproblems?",shortAnswer:"Tree traversal (inorder, preorder, postorder).",explanation:"Each node is visited once; no subproblem is repeated.",hint:"Tree traversal.",level:"basic",codeExample:"// inorder(node) = inorder(left) + visit(node) + inorder(right)"},{question:"How does memoization help binary recursion?",shortAnswer:"It reduces overlapping subproblems from exponential to linear.",explanation:"Memoization stores computed values, so each subproblem is solved once.",hint:"Caching.",level:"intermediate",codeExample:"// memo[n] = fib(n)"},{question:"What is the time complexity of memoized Fibonacci?",shortAnswer:"O(n) — linear time.",explanation:"Each value is computed once and stored.",hint:"O(n).",level:"intermediate",codeExample:"// O(n)"},{question:"What is the space complexity of memoized Fibonacci?",shortAnswer:"O(n) — for the memo array and recursion stack.",explanation:"The memo array is O(n), and recursion stack is O(n).",hint:"O(n).",level:"intermediate",codeExample:"// O(n) space"},{question:"How many recursive calls are made for fib(n) in naive recursion?",shortAnswer:"2ⁿ - 1 calls (approximately).",explanation:"The number of calls is exponential.",hint:"2ⁿ - 1.",level:"advanced",codeExample:"// ~2ⁿ calls"},{question:"How many recursive calls are made for fib(10) in naive recursion?",shortAnswer:"177 calls.",explanation:"The number of calls is 2 * fib(11) - 1 = 2*89 - 1 = 177.",hint:"177.",level:"intermediate",codeExample:"// 177 calls"},{question:"How many recursive calls are made for fib(20) in naive recursion?",shortAnswer:"21,891 calls.",explanation:"2 * fib(21) - 1 = 2*10946 - 1 = 21,891.",hint:"21,891.",level:"advanced",codeExample:"// 21,891 calls"},{question:"What is the recurrence for Tower of Hanoi?",shortAnswer:"T(n) = 2T(n-1) + O(1), T(1) = O(1)",explanation:"Each call makes two calls on n-1 and does one move.",hint:"2T(n-1) + 1.",level:"intermediate",codeExample:"// T(n) = 2T(n-1) + 1"},{question:"What is the time complexity of Tower of Hanoi?",shortAnswer:"O(2ⁿ) — exponential time.",explanation:"T(n) = 2T(n-1) + O(1) solves to O(2ⁿ).",hint:"Exponential.",level:"intermediate",codeExample:"// O(2ⁿ)"},{question:"What is the space complexity of Tower of Hanoi?",shortAnswer:"O(n) — recursion stack depth = n.",explanation:"The depth is n, so space is O(n).",hint:"O(n).",level:"basic",codeExample:"// O(n) space"},{question:"How many moves are there in Tower of Hanoi with n disks?",shortAnswer:"2ⁿ - 1 moves.",explanation:"The number of moves is exactly 2ⁿ - 1.",hint:"2ⁿ - 1.",level:"basic",codeExample:"// moves = 2^n - 1"},{question:"What is the recurrence for binary search (recursive)?",shortAnswer:"T(n) = T(n/2) + O(1), T(1) = O(1)",explanation:"Binary search makes one call on half the input, not two.",hint:"T(n/2) + 1.",level:"basic",codeExample:"// T(n) = T(n/2) + 1"},{question:"Is binary search a binary recursion?",shortAnswer:"No, it makes only one recursive call — it's linear recursion.",explanation:"Binary search has one branch, not two.",hint:"One call.",level:"intermediate",codeExample:"// one call per level"},{question:"What is the difference between binary recursion and linear recursion?",shortAnswer:"Binary has two calls per level; linear has one call per level.",explanation:"Binary forms a tree; linear forms a chain.",hint:"Two vs one call.",level:"basic",codeExample:"// binary: 2 calls, linear: 1 call"},{question:"What is the time complexity of binary recursion with two calls on n/2?",shortAnswer:"O(n) — if work per call is constant.",explanation:"T(n) = 2T(n/2) + O(1) solves to O(n).",hint:"O(n).",level:"advanced",codeExample:"// T(n) = 2T(n/2) + 1 → O(n)"},{question:"What is the time complexity of binary recursion with two calls on n/2 and O(n) work?",shortAnswer:"O(n log n) — like merge sort.",explanation:"T(n) = 2T(n/2) + O(n) solves to O(n log n).",hint:"O(n log n).",level:"advanced",codeExample:"// T(n) = 2T(n/2) + n → O(n log n)"},{question:"What is the recurrence for binary recursion with reduction by 2?",shortAnswer:"T(n) = 2T(n/2) + O(n), T(1) = O(1)",explanation:"This is the merge sort recurrence.",hint:"2T(n/2) + n.",level:"advanced",codeExample:"// T(n) = 2T(n/2) + n"},{question:"What is the time complexity of merge sort?",shortAnswer:"O(n log n) — linearithmic time.",explanation:"T(n) = 2T(n/2) + O(n) solves to O(n log n).",hint:"O(n log n).",level:"advanced",codeExample:"// O(n log n)"},{question:"What is the space complexity of merge sort?",shortAnswer:"O(n) — for the auxiliary array.",explanation:"Merge sort uses O(n) extra space for merging.",hint:"O(n).",level:"intermediate",codeExample:"// O(n) space"},{question:"What is the recurrence for binary recursion with two calls on n-1 and O(1) work?",shortAnswer:"T(n) = 2T(n-1) + O(1), T(1) = O(1) → O(2ⁿ).",explanation:"This is the Tower of Hanoi recurrence.",hint:"O(2ⁿ).",level:"advanced",codeExample:"// T(n) = 2T(n-1) + 1 → O(2ⁿ)"},{question:"What is the recurrence for binary recursion with two calls on n-1 and O(n) work?",shortAnswer:"T(n) = 2T(n-1) + O(n), T(1) = O(1) → O(n·2ⁿ).",explanation:"If each call does O(n) work, the total is O(n·2ⁿ).",hint:"O(n·2ⁿ).",level:"advanced",codeExample:"// T(n) = 2T(n-1) + n → O(n·2ⁿ)"},{question:"What is the space complexity of binary recursion with two calls on n-1?",shortAnswer:"O(n) — recursion stack depth = n.",explanation:"The depth is n, so space is O(n).",hint:"O(n).",level:"basic",codeExample:"// O(n) space"},{question:"When should you avoid binary recursion?",shortAnswer:"When it has overlapping subproblems and n is large.",explanation:"Use memoization, DP, or iteration instead.",hint:"Overlapping subproblems.",level:"intermediate",codeExample:"// Use DP for large n"},{question:"When is binary recursion appropriate?",shortAnswer:"When subproblems are independent and don't overlap (e.g., tree traversal).",explanation:"Non-overlapping subproblems give O(n) time.",hint:"Independent subproblems.",level:"intermediate",codeExample:"// tree traversal"}],F=()=>{const[s,l]=d.useState("overview"),n="animate-[fadeSlideUp_0.6s_ease-out_forwards] opacity-100",i=r=>`animate-[fadeSlideUp_0.5s_ease-out_${r*.08}s_forwards] opacity-100`;return e.jsxs("div",{className:"min-h-screen w-full bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100 font-sans leading-relaxed antialiased transition-colors duration-300",children:[e.jsxs("div",{className:"max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12",children:[e.jsxs("header",{className:t(n,"space-y-4"),children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs font-mono font-semibold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full",children:"Topic 49"}),e.jsx("span",{className:"text-xs font-medium text-gray-500 dark:text-gray-400",children:"Recursion Patterns"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white",children:"Binary Recursion"}),e.jsxs("p",{className:"text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl",children:["Understanding ",e.jsx("span",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:"binary recursion"})," — where each call branches into two recursive calls, forming a tree of calls with",e.jsx("span",{className:"text-emerald-600 dark:text-emerald-400 font-semibold",children:" O(2ⁿ)"})," time in the worst case."]})]}),e.jsx("nav",{className:"flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-800 pb-3",children:["overview","code","faq"].map(r=>e.jsxs("button",{onClick:()=>l(r),className:t("px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300",s===r?"bg-indigo-600 text-white shadow-md shadow-indigo-600/20 dark:shadow-indigo-500/20":"bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"),children:[r==="overview"&&"📖 Overview",r==="code"&&"☕ Code Examples",r==="faq"&&"❓ FAQ"]},r))}),e.jsxs("div",{className:"space-y-12",children:[s==="overview"&&e.jsxs("div",{className:"space-y-12",children:[e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," What is Binary Recursion?"]}),e.jsxs("div",{className:"prose prose-gray dark:prose-invert max-w-none",children:[e.jsxs("p",{children:[e.jsx("strong",{children:"Binary recursion"})," is a pattern where a function makes ",e.jsx("strong",{children:"two recursive calls"}),"per invocation, creating a ",e.jsx("strong",{children:"binary tree"})," of recursive calls. This is a step up from linear recursion and is typical of divide-and-conquer algorithms that split the problem into two subproblems."]}),e.jsxs("p",{children:["The recurrence for binary recursion is:",e.jsx("span",{className:"block font-mono text-center text-lg my-2",children:"T(n) = 2T(n/2) + O(1)   or   T(n) = T(n-1) + T(n-2) + O(1)"}),"The first gives ",e.jsx("strong",{children:"O(n)"})," (tree traversal), the second gives ",e.jsx("strong",{children:"O(2ⁿ)"}),"(naive Fibonacci). Both use ",e.jsx("strong",{children:"O(n)"})," space due to the recursion stack."]}),e.jsx("p",{children:"Think of it like a family tree: each person has two parents, who each have two parents, and so on. The number of ancestors doubles each generation — that's binary recursion. Alternatively, think of it like exploring both branches of a binary tree: you visit the left, then the right."})]})]}),e.jsxs("section",{className:t(n,"space-y-6"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Key Characteristics"]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[{icon:"🌳",title:"Two Recursive Calls",desc:"Each function call makes exactly two recursive calls (or zero in the base case)."},{icon:"📊",title:"Binary Tree Structure",desc:"The recursion forms a binary tree of calls."},{icon:"⏱️",title:"O(2ⁿ) or O(n) Time",desc:"Time depends on whether subproblems overlap (O(2ⁿ)) or are independent (O(n))."},{icon:"💾",title:"O(n) Space",desc:"The recursion stack depth is n, so space is O(n) in the worst case."}].map((r,a)=>e.jsxs("div",{className:t(i(a),"p-5 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10","hover:scale-[1.01] hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsx("div",{className:"text-2xl mb-2",children:r.icon}),e.jsx("h3",{className:"font-bold text-indigo-600 dark:text-indigo-400",children:r.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Examples"]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm text-left border border-gray-200 dark:border-gray-700 rounded-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 border-b",children:"Algorithm"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Recurrence"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Time"}),e.jsx("th",{className:"px-4 py-2 border-b",children:"Space"})]})}),e.jsx("tbody",{children:[["Naive Fibonacci","T(n) = T(n-1) + T(n-2) + O(1)","O(2ⁿ)","O(n)"],["Tree Traversal","T(n) = 2T(n/2) + O(1)","O(n)","O(log n)"],["Tower of Hanoi","T(n) = 2T(n-1) + O(1)","O(2ⁿ)","O(n)"],["Binary Search (recursive)","T(n) = T(n/2) + O(1)","O(log n)","O(log n)"],["Divide & Conquer Max","T(n) = 2T(n/2) + O(1)","O(n)","O(log n)"]].map(([r,a,m,x],p)=>e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-100",children:r}),e.jsx("td",{className:"px-4 py-2 font-mono text-indigo-600 dark:text-indigo-400",children:a}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:m}),e.jsx("td",{className:"px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400",children:x})]},p))})]})})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Visual Intuition: The Binary Tree"]}),e.jsxs("div",{className:"w-full rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-4 sm:p-6",children:[e.jsxs("svg",{viewBox:"0 0 800 300",className:"w-full h-auto max-h-64",role:"img","aria-label":"Binary recursion tree",children:[e.jsx("defs",{children:e.jsx("marker",{id:"arrow49",markerWidth:"10",markerHeight:"7",refX:"10",refY:"3.5",orient:"auto",children:e.jsx("polygon",{points:"0 0, 10 3.5, 0 7",fill:"#6b7280"})})}),e.jsx("text",{x:"400",y:"20",textAnchor:"middle",fontSize:"12",fill:"#374151",className:"dark:fill-gray-300",children:"Binary Recursion: A Tree of Calls"}),e.jsx("circle",{cx:"400",cy:"50",r:"20",fill:"#818cf8",opacity:"0.9"}),e.jsx("text",{x:"400",y:"56",textAnchor:"middle",fontSize:"11",fill:"white",fontWeight:"bold",children:"n"}),e.jsx("line",{x1:"400",y1:"70",x2:"280",y2:"90",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow49)"}),e.jsx("line",{x1:"400",y1:"70",x2:"520",y2:"90",stroke:"#6b7280",strokeWidth:"2",markerEnd:"url(#arrow49)"}),e.jsx("circle",{cx:"280",cy:"105",r:"18",fill:"#34d399",opacity:"0.8"}),e.jsx("text",{x:"280",y:"111",textAnchor:"middle",fontSize:"10",fill:"white",children:"n-1"}),e.jsx("circle",{cx:"520",cy:"105",r:"18",fill:"#34d399",opacity:"0.8"}),e.jsx("text",{x:"520",y:"111",textAnchor:"middle",fontSize:"10",fill:"white",children:"n-2"}),e.jsx("line",{x1:"280",y1:"123",x2:"210",y2:"140",stroke:"#6b7280",strokeWidth:"2"}),e.jsx("line",{x1:"280",y1:"123",x2:"350",y2:"140",stroke:"#6b7280",strokeWidth:"2"}),e.jsx("line",{x1:"520",y1:"123",x2:"450",y2:"140",stroke:"#6b7280",strokeWidth:"2"}),e.jsx("line",{x1:"520",y1:"123",x2:"590",y2:"140",stroke:"#6b7280",strokeWidth:"2"}),e.jsx("circle",{cx:"210",cy:"155",r:"15",fill:"#f472b6",opacity:"0.7"}),e.jsx("text",{x:"210",y:"160",textAnchor:"middle",fontSize:"9",fill:"white",children:"n-2"}),e.jsx("circle",{cx:"350",cy:"155",r:"15",fill:"#f472b6",opacity:"0.7"}),e.jsx("text",{x:"350",y:"160",textAnchor:"middle",fontSize:"9",fill:"white",children:"n-3"}),e.jsx("circle",{cx:"450",cy:"155",r:"15",fill:"#f472b6",opacity:"0.7"}),e.jsx("text",{x:"450",y:"160",textAnchor:"middle",fontSize:"9",fill:"white",children:"n-3"}),e.jsx("circle",{cx:"590",cy:"155",r:"15",fill:"#f472b6",opacity:"0.7"}),e.jsx("text",{x:"590",y:"160",textAnchor:"middle",fontSize:"9",fill:"white",children:"n-4"}),e.jsx("text",{x:"400",y:"210",textAnchor:"middle",fontSize:"10",fill:"#6b7280",children:"… (exponential growth)"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fontSize:"11",fill:"#374151",className:"dark:fill-gray-300",children:"Number of calls doubles at each level → 2ⁿ calls total"}),e.jsx("text",{x:"400",y:"270",textAnchor:"middle",fontSize:"11",fill:"#6b7280",children:"Depth = n → O(n) stack space"})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-2",children:"Binary recursion creates a binary tree of calls. The number of calls grows exponentially (2ⁿ), but the depth is n (O(n) space)."})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Recurrence Relations"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-red-50/60 dark:bg-red-900/20 p-5 rounded-xl border border-red-200 dark:border-red-800",children:[e.jsx("p",{className:"font-semibold text-red-600 dark:text-red-400",children:"Exponential (Overlapping)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = T(n-1) + T(n-2) + O(1),   T(0)=T(1)=O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-red-600 dark:text-red-400",children:"O(2ⁿ)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:"Example: Naive Fibonacci"})]}),e.jsxs("div",{className:"bg-emerald-50/60 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800",children:[e.jsx("p",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"Linear (Non-overlapping)"}),e.jsx("p",{className:"font-mono text-lg text-center",children:"T(n) = 2T(n/2) + O(1),   T(1) = O(1)"}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400 mt-2",children:["Solution: ",e.jsx("span",{className:"font-mono text-emerald-600 dark:text-emerald-400",children:"O(n)"})]}),e.jsx("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:"Example: Tree Traversal"})]})]}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["Both use ",e.jsx("span",{className:"font-mono",children:"O(n)"})," space for the recursion stack."]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Real-World Examples"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Genealogy (Family Tree):"})," ","Each person has two parents (binary recursion). The number of ancestors doubles each generation."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Binary Tree Traversal:"})," ","Exploring a binary tree: visit left subtree, visit right subtree."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Classroom Example:"})," ",e.jsx("strong",{children:"Swadeep"})," and ",e.jsx("strong",{children:"Tuhina"})," are exploring all possible paths in a binary decision tree. Each decision branches into two options — that's binary recursion."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:"Game Trees:"})," ","In chess, each position branches into many moves, but a binary decision tree is a simplified version where each position has two options."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Professional Tips"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[{tip:"Use memoization for overlapping subproblems",desc:"Naive Fibonacci (O(2ⁿ)) can be reduced to O(n) with memoization."},{tip:"Understand the difference between overlapping and non-overlapping",desc:"Tree traversal is O(n) because subproblems don't overlap; Fibonacci is O(2ⁿ) because they do."},{tip:"Space is O(n) for both types",desc:"The recursion depth is n for both, so space is linear."},{tip:"Use iteration or DP when possible",desc:"For Fibonacci, iteration is O(n) time and O(1) space."}].map((r,a)=>e.jsxs("div",{className:t(i(a+4),"p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800","transition-all duration-300 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700"),children:[e.jsxs("p",{className:"font-semibold text-indigo-600 dark:text-indigo-400",children:["✦ ",r.tip]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-1",children:r.desc})]},a))})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Common Mistakes"]}),e.jsxs("ul",{className:"space-y-3 list-disc pl-6 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Confusing overlapping and non-overlapping subproblems:"})," Tree traversal is O(n) because each node is visited once. Fibonacci is O(2ⁿ) because the same subproblems are recomputed many times."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Ignoring the exponential time in Fibonacci:"})," Many beginners think Fibonacci is O(n) because it looks simple. It's actually O(2ⁿ) — a huge difference."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Forgetting the base case:"})," Binary recursion requires two base cases (n=0 and n=1 for Fibonacci, or n=1 for tree traversal)."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Assuming space is also exponential:"})," Space is O(n) for both types because only one path is explored at a time."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Not using memoization for overlapping subproblems:"})," Memoization turns O(2ⁿ) into O(n) for Fibonacci.",e.jsxs("span",{className:"block text-sm text-gray-500 dark:text-gray-400 mt-1",children:["— ",e.jsx("strong",{children:"Abhronila"})," once ran fib(40) and waited 5 minutes. She learned about memoization and got the answer instantly."]})]})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Best Practices"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use memoization"})," for overlapping subproblems to reduce exponential time to polynomial."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Use iterative DP"})," for O(1) space when possible."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Identify the recursion type"})," — overlapping or non-overlapping — to determine the correct complexity."]})}),e.jsx("div",{className:"p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40",children:e.jsxs("p",{className:"text-gray-700 dark:text-gray-200",children:[e.jsx("span",{className:"font-semibold text-emerald-600 dark:text-emerald-400",children:"✓"})," ",e.jsx("strong",{children:"Document the recurrence"})," in comments to explain the complexity."]})})]})]}),e.jsxs("section",{className:t(n,"space-y-4"),children:[e.jsxs("h2",{className:"text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2",children:[e.jsx("span",{className:"text-indigo-500",children:"●"})," Mini Checklist"]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:["✅ Can you identify binary recursion in code?","✅ Do you know the two types (overlapping and non-overlapping)?","✅ Do you know the time complexity for each type?","✅ Do you know the space complexity (O(n)) and why?","✅ Can you implement binary recursion with correct base cases?","✅ Can you use memoization for overlapping subproblems?"].map((r,a)=>e.jsx("div",{className:t(i(a+8),"p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-700 dark:text-gray-300","transition-colors duration-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"),children:r},a))})]}),e.jsxs("section",{className:t(n,"space-y-3 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40"),children:[e.jsx("h3",{className:"text-lg font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2",children:"💡 Think About…"}),e.jsxs("ul",{className:"space-y-2 text-amber-700 dark:text-amber-200/80 text-sm list-disc pl-5",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Observe carefully:"})," For naive Fibonacci, how many calls are made for fib(5)? 15 calls. For fib(10), 177 calls. For fib(30), 2.6 million calls. That's exponential growth!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Try changing this:"})," What if you add memoization to Fibonacci? The number of calls becomes O(n) — a huge improvement!"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Think about:"})," A school in ",e.jsx("strong",{children:"Barrackpore"})," has a binary tree of decisions for scheduling. Traversing the entire tree visits each node once (O(n)), but exploring all paths (like Fibonacci) would be exponential."]})]})]})]}),s==="code"&&e.jsxs("div",{className:"space-y-8",children:[e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Recursion — Naive Fibonacci (O(2ⁿ))"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Classic binary recursion with overlapping subproblems — O(2ⁿ) time, O(n) space."}),e.jsx(o,{fileModule:z,title:"FibonacciBinary.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Recursion — Tree Traversal (O(n))"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Binary recursion without overlapping subproblems — O(n) time, O(n) space."}),e.jsx(o,{fileModule:D,title:"TreeTraversalBinary.java",highlightLines:[]})]}),e.jsxs("section",{className:t(n,"space-y-3"),children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:"☕ Binary Recursion — Tower of Hanoi (O(2ⁿ))"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 text-sm",children:"Binary recursion with two calls on n-1 — O(2ⁿ) time, O(n) space."}),e.jsx(o,{fileModule:M,title:"HanoiBinary.java",highlightLines:[]})]})]}),s==="faq"&&e.jsx("div",{className:t(n,"space-y-4"),children:e.jsx(c,{title:"Binary Recursion — FAQs",questions:I})})]}),e.jsx("div",{className:t(n,"pt-4 border-t border-gray-200 dark:border-gray-800"),children:e.jsx(h,{note:`Binary recursion is a powerful pattern, but students often confuse the two types: overlapping and 
              non-overlapping subproblems. I emphasize that tree traversal is O(n) because each node is visited once, 
              while Fibonacci is O(2ⁿ) because of repeated work. This is the perfect lead-in to memoization and 
              dynamic programming. Show students the call tree for fib(5) and then fib(10) to visualize the explosion. 
              Also, remind them that space is O(n) for both because the recursion stack depth is linear. 
              Binary recursion is the foundation of many important algorithms, from sorting to graph traversal.`})}),e.jsx("footer",{className:"text-center text-xs text-gray-400 dark:text-gray-600 pt-8 border-t border-gray-200 dark:border-gray-800",children:e.jsx("p",{children:"Topic 49 · Binary Recursion · Built with ❤️ for the classroom"})})]}),e.jsx("style",{children:`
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
      `})]})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));export{U as T,H as a,Q as b,J as c,Y as d};
