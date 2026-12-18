import{b as t,j as e,a9 as b}from"./vendor-react-core-ChRuzK86.js";import{F as P,P as I,T as W}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const L=[{question:"What is the Simplex Method?",shortAnswer:"An algebraic algorithm for solving linear programming problems with any number of variables.",explanation:"The Simplex Method is a systematic procedure that finds the optimal solution by moving from one corner point to another, improving the objective value at each step.",hint:"Think of it as an algebraic search algorithm.",level:"basic",codeExample:"Simplex Method: algebraic, iterative, handles many variables"},{question:"Why is the graphical method limited to two variables?",shortAnswer:"Graphs can only visualize two dimensions (x and y axes).",explanation:"The graphical method relies on plotting constraints in 2D space. With three or more variables, we need higher-dimensional visualization which is not practical.",hint:"Graphs are 2D.",level:"basic",codeExample:"2 variables → 2D graph, 3+ variables → need algebra"},{question:"What is the main advantage of the Simplex Method over graphical method?",shortAnswer:"It can handle any number of variables and constraints.",explanation:"The Simplex Method is algebraic and systematic, making it suitable for large-scale problems with many variables and constraints.",hint:"Scalability and efficiency.",level:"intermediate",codeExample:"Handles 100+ variables, graphical handles only 2"},{question:"Who developed the Simplex Method?",shortAnswer:"George Dantzig in 1947.",explanation:"George Dantzig developed the Simplex Method while working for the U.S. Air Force. It revolutionized optimization and is still widely used today.",hint:"Developed in 1947.",level:"basic",codeExample:"George Dantzig, 1947"},{question:"What types of problems require the Simplex Method?",shortAnswer:"LP problems with more than 2 variables or many constraints.",explanation:"Any LP problem that cannot be solved graphically (due to dimension or scale) requires the Simplex Method.",hint:"Problems with 3+ variables.",level:"intermediate",codeExample:"3 variables, 5 variables, 100 variables"},{question:"How does the Simplex Method find the optimal solution?",shortAnswer:"It moves from one corner point to another, improving the objective value each time.",explanation:"The Simplex Method starts at a feasible corner point, then systematically moves to adjacent corner points with better objective values until no improvement is possible.",hint:"Corner point to corner point, improving each time.",level:"advanced",codeExample:"Start at (0,0) → move to better corner → continue until optimal"},{question:"What is the fundamental theorem of LP that supports the Simplex Method?",shortAnswer:"The optimal solution of an LP problem is at a corner point of the feasible region.",explanation:"This theorem justifies the Simplex Method's approach of searching corner points. It only needs to check corner points, not all feasible points.",hint:"Optimal at corner points.",level:"advanced",codeExample:"Check corner points → find optimal"},{question:"Why can't we use graphical method for real-world problems?",shortAnswer:"Real-world problems often have many variables and constraints.",explanation:"Business, industry, and government problems typically involve dozens or hundreds of variables, making graphical methods impractical.",hint:"Too many variables to graph.",level:"intermediate",codeExample:"50 products, 30 resources → cannot graph"},{question:"What is the difference between algebraic and geometric methods?",shortAnswer:"Algebraic uses equations and arithmetic; geometric uses graphs and visualization.",explanation:"The graphical method is geometric (visual). The Simplex Method is algebraic (numerical), making it more suitable for computation.",hint:"Equations vs. graphs.",level:"intermediate",codeExample:"Algebraic: row operations, Geometric: plotting lines"},{question:"Can the Simplex Method be automated?",shortAnswer:"Yes, it can be implemented in computer programs and software.",explanation:"The Simplex Method is algorithmic and systematic, making it ideal for computer implementation. Many software packages use it.",hint:"Yes, it's algorithmic.",level:"basic",codeExample:"Excel Solver, MATLAB, Python libraries"},{question:"What is the feasibility region in the Simplex Method?",shortAnswer:"The set of all points satisfying all constraints.",explanation:"The Simplex Method works within the feasible region, moving from one corner point to another until optimality is reached.",hint:"All feasible solutions.",level:"intermediate",codeExample:"Feasible region = intersection of all constraints"},{question:"What is a corner point in the Simplex Method?",shortAnswer:"A basic feasible solution where some variables are zero.",explanation:"In the Simplex Method, corner points are represented as basic feasible solutions with a specific set of variables (basic variables) and the rest at zero.",hint:"Basic feasible solution.",level:"advanced",codeExample:"Basic variables: positive, Non-basic variables: zero"},{question:"How does the Simplex Method know when to stop?",shortAnswer:"When no improvement in objective value is possible (optimality condition).",explanation:"The Simplex Method checks if any entering variable can improve the objective. If none can, the current solution is optimal.",hint:"No better solution exists.",level:"advanced",codeExample:"All reduced costs ≤ 0 (maximization)"},{question:"What is the role of slack variables in the Simplex Method?",shortAnswer:"They convert inequality constraints to equalities.",explanation:"Slack variables are added to ≤ constraints to make them equalities, allowing the Simplex Method to work with a system of equations.",hint:"Convert ≤ to =.",level:"intermediate",codeExample:"2x + y ≤ 10 → 2x + y + s = 10"},{question:"What is the Big-M Method?",shortAnswer:"A variant of the Simplex Method for problems with ≥ or = constraints.",explanation:"The Big-M Method uses artificial variables and a large penalty (M) to handle constraints that are not in standard form.",hint:"For ≥ and = constraints.",level:"advanced",codeExample:"Minimize M × artificial variables"},{question:"What industries use the Simplex Method?",shortAnswer:"Manufacturing, logistics, finance, energy, and many more.",explanation:"Any industry that needs to optimize resource allocation, production, or logistics can use the Simplex Method.",hint:"Many industries use optimization.",level:"basic",codeExample:"Factories, airlines, banks, hospitals"},{question:"How does the Simplex Method handle large problems?",shortAnswer:"Systematically and efficiently using matrix operations.",explanation:"The Simplex Method uses tables (tableaus) and row operations to solve problems efficiently, even with hundreds of variables.",hint:"Uses tables and row operations.",level:"advanced",codeExample:"Tableau: rows = constraints, columns = variables"}],V=`TOPIC 0: NEED FOR THE SIMPLEX METHOD\r
====================================\r
\r
INTRODUCTION\r
------------\r
The Simplex Method is an algebraic algorithm for solving linear \r
programming problems. It was developed by George Dantzig in 1947 \r
and remains the foundation of LP solving.\r
\r
WHY DO WE NEED THE SIMPLEX METHOD?\r
----------------------------------\r
1. Graphical Method Limitations:\r
   - Limited to 2 variables\r
   - Hard to scale\r
   - Not computational\r
   - Visual only\r
\r
2. Real-World Problems:\r
   - Many variables (products, resources)\r
   - Complex constraints\r
   - Large scale\r
   - Need computational solution\r
\r
3. Simplex Method Advantages:\r
   - Handles any number of variables\r
   - Systematic and algorithmic\r
   - Can be computerized\r
   - Efficient for large problems\r
   - Provides sensitivity analysis\r
\r
GRAPHICAL METHOD LIMITATIONS\r
----------------------------\r
1. 2 Variables Only:\r
   - x and y axes only\r
   - Cannot plot z dimension\r
   - 3D graphs are difficult\r
\r
2. Not Scalable:\r
   - Many constraints → messy graph\r
   - Hard to find all corner points\r
   - Manual and time-consuming\r
\r
3. Not Computational:\r
   - Cannot be automated\r
   - Not suitable for software\r
   - Limited to small problems\r
\r
SIMPLEX METHOD ADVANTAGES\r
-------------------------\r
1. Any Number of Variables:\r
   - Handles 2, 3, 10, 100+ variables\r
   - Uses algebraic approach\r
   - No visualization needed\r
\r
2. Systematic Approach:\r
   - Step-by-step algorithm\r
   - Moves from corner to corner\r
   - Improves objective each step\r
\r
3. Computational:\r
   - Can be implemented in software\r
   - Efficient and reliable\r
   - Scalable to large problems\r
\r
4. Proven Optimality:\r
   - Optimality conditions\r
   - No need to guess\r
   - Mathematical proof\r
\r
COMPARISON SUMMARY\r
------------------\r
| Feature | Graphical | Simplex |\r
|---------|-----------|---------|\r
| Variables | 2 max | Any number |\r
| Approach | Geometric | Algebraic |\r
| Scalability | Poor | Excellent |\r
| Computation | Manual | Computer-friendly |\r
| Real-world | Limited | Widely used |\r
\r
WHEN TO USE SIMPLEX METHOD\r
--------------------------\r
1. More than 2 variables\r
2. Many constraints\r
3. Large-scale problems\r
4. Need computational solution\r
5. Real-world applications\r
\r
KEY TAKEAWAYS\r
------------\r
✓ Graphical method is limited to 2 variables\r
✓ Real-world problems have many variables\r
✓ Simplex Method handles any number\r
✓ Simplex is algebraic and systematic\r
✓ Can be computerized and scaled\r
✓ Foundation of modern optimization\r
\r
TEACHER'S NOTE\r
--------------\r
The Simplex Method is a natural progression from graphical LP. \r
While graphical method builds intuition, Simplex is the workhorse \r
of optimization. Understanding why Simplex is needed prepares \r
students for the algebraic journey ahead."`,U=()=>{const[i,f]=t.useState("concept"),[g,j]=t.useState({}),[c,k]=t.useState(null),[x,N]=t.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: When Graphical Method Works",problem:`Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x, y ≥ 0

This is a 2-variable problem that can be solved graphically.`,solution:"Graphical method works well here. Optimal solution: (4, 2) with Z = 16",detailedSolution:`Step 1: Graph the constraints
2x + y = 10 → (5,0), (0,10)
x + 2y = 8 → (8,0), (0,4)

Step 2: Identify feasible region
Shade the intersection of all constraints

Step 3: Find corner points
(0,0), (5,0), (4,2), (0,4)

Step 4: Evaluate Z at each corner
Z(0,0) = 0
Z(5,0) = 15
Z(4,2) = 16 ← Maximum
Z(0,4) = 8

Why graphical works: Only 2 variables, easy to visualize.`},{id:2,title:"Example 2: When Graphical Method Fails",problem:`Maximize Z = 4x + 5y + 3z
Subject to:
2x + y + z ≤ 10
x + 3y + 2z ≤ 15
2x + 2y + z ≤ 12
x, y, z ≥ 0

This is a 3-variable problem that cannot be solved graphically.`,solution:"Graphical method cannot handle 3 variables. Need the Simplex Method.",detailedSolution:`Why graphical fails:

1. 3 variables require 3D visualization
- Graphs are 2D (x and y axes)
- Adding z requires 3D plotting
- 3D graphs are difficult to read

2. Feasible region becomes a polyhedron
- In 2D: polygon (shaded area)
- In 3D: polyhedron (3D shape)
- Hard to visualize and find corners

3. More corner points to check
- 2 variables: 4-6 corner points
- 3 variables: 8-12 corner points
- Hard to find all corners manually

Need for Simplex Method:
- Systematic algebraic approach
- Handles any number of variables
- Efficient and reliable`},{id:3,title:"Example 3: Large-Scale Problem",problem:"A factory produces 5 products using 4 resources. The LP problem has 5 variables and 4 constraints. How would you solve this?",solution:"This problem has too many variables for graphical method. The Simplex Method is required.",detailedSolution:`Problem characteristics:
- 5 variables (x₁, x₂, x₃, x₄, x₅)
- 4 constraints
- 1 objective function
- 5 non-negativity constraints

Why graphical fails:
1. Cannot plot in 5 dimensions
2. Too many variables to visualize
3. Too many corner points to check manually

Simplex Method advantages:
1. Algebraic (not geometric)
2. Systematic and algorithmic
3. Handles any number of variables
4. Efficient for large problems
5. Can be computerized`},{id:4,title:"Example 4: Real-World Application",problem:"A company wants to maximize profit from 50 products using 30 resources. Each product has different profit margins and resource requirements. How should this be solved?",solution:"This is a large-scale LP problem requiring the Simplex Method.",detailedSolution:`Real-world characteristics:
- 50 products → 50 variables
- 30 resources → 30 constraints
- Complex profit and cost structures
- Multiple constraints and variables

Why graphical fails:
1. Cannot graph 50 variables
2. Too many corner points (combinatorial explosion)
3. Manual solution impossible
4. Need computational approach

Simplex Method in practice:
- Used in business, industry, government
- Handles problems with thousands of variables
- Efficient and reliable
- Can be implemented in software
- Foundation for more advanced methods`}],M=[{id:1,title:"Identify the Limitation",problem:"Consider the LP problem: Maximize Z = 2x₁ + 3x₂ + 4x₃ subject to constraints. Why can't this be solved graphically?",hint:"Think about the number of variables and the dimensions needed for visualization.",solution:"This problem has 3 variables (x₁, x₂, x₃). Graphical method is limited to 2 variables because we can only plot in 2D. Need the Simplex Method."},{id:2,title:"When to Use Simplex Method",problem:"A factory produces 10 products using 5 resources. Should you use graphical method or Simplex Method?",hint:"Consider the number of variables and constraints in the problem.",solution:"Use the Simplex Method. With 10 variables, graphical method is impossible. The Simplex Method handles any number of variables and constraints."},{id:3,title:"Comparing Methods",problem:"Compare graphical method and Simplex Method. What are the advantages and limitations of each?",hint:"Think about visualization, number of variables, and practical application.",solution:"Graphical Method: Good for 2 variables, visual, intuitive, limited to small problems. Simplex Method: Handles any variables, algebraic, systematic, can be computerized, scalable."}],A=a=>{j(s=>({...s,[a]:!s[a]}))},z=[{feature:"Number of variables",graphical:"2 variables max",simplex:"Any number"},{feature:"Visualization",graphical:"2D graphs",simplex:"Algebraic (no graphs)"},{feature:"Ease of use",graphical:"Intuitive, visual",simplex:"Requires practice"},{feature:"Computational efficiency",graphical:"Manual (small problems)",simplex:"Efficient for large problems"},{feature:"Corner points",graphical:"Easy to find",simplex:"Systematic search"},{feature:"Real-world applicability",graphical:"Limited",simplex:"Widely used"}];return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Need for the Simplex Method"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn why the Simplex Method is essential for solving linear programming problems with more than two variables and how it overcomes the limitations of graphical methods."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(a=>e.jsx("button",{onClick:()=>f(a.id),className:b("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Simplex Method?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The Simplex Method is an algebraic algorithm for solving linear programming problems. It was developed by George Dantzig in 1947 and is the foundation of modern LP solving. Unlike the graphical method, which is limited to two variables, the Simplex Method can handle problems with any number of variables and constraints."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Features"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Algebraic (not geometric)"}),e.jsx("li",{children:"Handles any number of variables"}),e.jsx("li",{children:"Systematic and iterative"}),e.jsx("li",{children:"Can be computerized"}),e.jsx("li",{children:"Proven optimality"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It's Needed"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Graphical method limited to 2 variables"}),e.jsx("li",{children:"Real-world problems have many variables"}),e.jsx("li",{children:"Need efficient computational approach"}),e.jsx("li",{children:"Foundation for advanced optimization"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Limitations of the Graphical Method"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"1. Limited to 2 Variables"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Can only solve problems with two decision variables (x and y)."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x, y only"})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"2. Hard to Scale"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Manual graphing becomes complex with many constraints."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Many lines = messy"})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"3. Not Computational"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Cannot be easily automated for large problems."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Manual only"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Graphical vs Simplex Method"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Feature"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Graphical Method"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Simplex Method"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:z.map((a,s)=>e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:a.feature}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:a.graphical}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:a.simplex})]},`compare-${s}`))})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Why the Simplex Method is Better"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Advantages"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Handles any number of variables"}),e.jsx("li",{children:"Systematic and algorithmic"}),e.jsx("li",{children:"Can be computerized"}),e.jsx("li",{children:"Efficient for large problems"}),e.jsx("li",{children:"Provides sensitivity analysis"}),e.jsx("li",{children:"Proven optimality conditions"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Real-World Applications"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Manufacturing planning"}),e.jsx("li",{children:"Supply chain optimization"}),e.jsx("li",{children:"Financial portfolio management"}),e.jsx("li",{children:"Resource allocation"}),e.jsx("li",{children:"Transportation and logistics"}),e.jsx("li",{children:"Energy production planning"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Understanding the Simplex Method"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Think of Simplex as an algebraic search algorithm"}),e.jsx("li",{children:"It moves from one corner point to another"}),e.jsx("li",{children:"It improves the objective at each step"}),e.jsx("li",{children:"It stops when no improvement is possible"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Thinking Simplex is harder than it is"}),e.jsx("li",{children:"Not understanding why graphical fails"}),e.jsx("li",{children:"Forgetting that Simplex is systematic"}),e.jsx("li",{children:"Overlooking the importance of standard form"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Understand graphical method limitations"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Recognize when Simplex is needed"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Understand Simplex advantages"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Know real-world applications"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Prepare for algebraic approach"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Ready to learn Simplex procedure"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(a=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>A(a.id),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:g[a.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),g[a.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.detailedSolution})]})]},`example-${a.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:M.map(a=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>k(c===a.id?null:a.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:c===a.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>N(x===a.id?null:a.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:x===a.id?"Hide Hint":"Show Hint"})]}),x===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",a.hint]})}),c===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:a.solution})})]},a.id))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Understanding the Need for Simplex"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Recognize limitations:"})," Graphical method only works for 2 variables"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Think about scale:"})," Real-world problems have many variables"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Consider computation:"})," Simplex can be automated"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Visualize the transition:"})," From geometric to algebraic approach"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(P,{title:"Need for the Simplex Method FAQs",questions:L})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{content:V,title:"Need for the Simplex Method",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(W,{note:"The Simplex Method is a natural progression from graphical LP. I tell my students that while the graphical method is great for building intuition, the Simplex Method is the workhorse of optimization. It's like learning to drive a car vs. riding a bicycle - the bicycle (graphical method) is great for learning the basics, but you need a car (Simplex) for serious travel. Understanding why Simplex is needed helps students appreciate its power and prepares them for the algebraic journey ahead."})})]})})},re=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})),D=[{question:"What is standard form in LP?",shortAnswer:"A specific format with maximization objective, equality constraints, and non-negative variables.",explanation:"Standard form requires: (1) Maximization objective, (2) All constraints as equalities, (3) All variables ≥ 0, (4) RHS ≥ 0.",hint:"Max, equalities, non-negative.",level:"basic",codeExample:"Max Z = c₁x₁ + c₂x₂, a₁₁x₁ + a₁₂x₂ = b₁, x₁, x₂ ≥ 0"},{question:"Why is standard form needed for the Simplex Method?",shortAnswer:"It creates a system of linear equations that the Simplex Method can solve algebraically.",explanation:"The Simplex Method requires equality constraints to work with basic feasible solutions and perform row operations.",hint:"System of equations needed.",level:"intermediate",codeExample:"Equalities → basic variables → simplex operations"},{question:"How do you convert a minimization problem to standard form?",shortAnswer:"Multiply the objective function by -1 and maximize.",explanation:"Minimize Z = c₁x₁ + c₂x₂ is equivalent to Maximize Z' = -c₁x₁ - c₂x₂.",hint:"Multiply by -1 and maximize.",level:"basic",codeExample:"Min Z = 3x + 4y → Max Z' = -3x - 4y"},{question:"What is a slack variable?",shortAnswer:"A variable added to a ≤ constraint to convert it to an equality.",explanation:"For constraint a₁x₁ + a₂x₂ ≤ b, add slack variable s ≥ 0 to get a₁x₁ + a₂x₂ + s = b.",hint:"Added to ≤ constraints.",level:"intermediate",codeExample:"2x + y ≤ 10 → 2x + y + s = 10, s ≥ 0"},{question:"What is a surplus variable?",shortAnswer:"A variable subtracted from a ≥ constraint to convert it to an equality.",explanation:"For constraint a₁x₁ + a₂x₂ ≥ b, subtract surplus variable s ≥ 0 to get a₁x₁ + a₂x₂ - s = b.",hint:"Subtracted from ≥ constraints.",level:"intermediate",codeExample:"x + y ≥ 8 → x + y - s = 8, s ≥ 0"},{question:"What is the difference between slack and surplus variables?",shortAnswer:"Slack is added to ≤ constraints; surplus is subtracted from ≥ constraints.",explanation:"Both convert inequalities to equalities. Slack represents unused resources. Surplus represents excess over requirements.",hint:"Slack for ≤, surplus for ≥.",level:"intermediate",codeExample:"≤ → +s, ≥ → -s"},{question:"How do you handle equality constraints in standard form?",shortAnswer:"Keep them as equalities (no slack or surplus variables needed).",explanation:"Equality constraints are already in standard form. They don't need conversion.",hint:"Keep as is.",level:"basic",codeExample:"x + y = 10 → x + y = 10"},{question:"What happens to the objective function when adding slack variables?",shortAnswer:"Slack variables get coefficient 0 in the objective function.",explanation:"Slack variables don't affect the objective value. They are added with coefficient 0.",hint:"Coefficient 0.",level:"intermediate",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"},{question:"How do you handle variables that can be negative?",shortAnswer:"Replace x with x₁ - x₂ where x₁, x₂ ≥ 0.",explanation:"Any unrestricted variable x can be written as the difference of two non-negative variables.",hint:"x = x₁ - x₂, both ≥ 0.",level:"advanced",codeExample:"x unrestricted → x = x₁ - x₂, x₁, x₂ ≥ 0"},{question:"What is the role of the right-hand side (RHS) in standard form?",shortAnswer:"The RHS must be non-negative.",explanation:"The Simplex Method requires b ≥ 0 for all constraints. If b < 0, multiply the constraint by -1.",hint:"RHS ≥ 0.",level:"intermediate",codeExample:"2x - y ≤ -3 → multiply by -1: -2x + y ≥ 3"},{question:"What are the four requirements of standard form?",shortAnswer:"Maximization, equality constraints, non-negative variables, and non-negative RHS.",explanation:"1) Objective: Maximize, 2) Constraints: Equalities, 3) Variables: ≥ 0, 4) RHS: ≥ 0.",hint:"Max, equalities, non-negative, RHS.",level:"basic",codeExample:"Max Z, Ax = b, x ≥ 0, b ≥ 0"},{question:"How do you convert a ≥ constraint to equality?",shortAnswer:"Subtract a surplus variable.",explanation:"For a₁x₁ + a₂x₂ ≥ b, subtract s ≥ 0: a₁x₁ + a₂x₂ - s = b.",hint:"Subtract surplus.",level:"intermediate",codeExample:"x + y ≥ 6 → x + y - s₁ = 6"},{question:"How do you convert a ≤ constraint to equality?",shortAnswer:"Add a slack variable.",explanation:"For a₁x₁ + a₂x₂ ≤ b, add s ≥ 0: a₁x₁ + a₂x₂ + s = b.",hint:"Add slack.",level:"intermediate",codeExample:"2x + y ≤ 10 → 2x + y + s₁ = 10"},{question:"What is the difference between standard form and canonical form?",shortAnswer:"Standard form has equality constraints; canonical form is used for initial simplex tableau.",explanation:"Standard form is the general format. Canonical form includes basic variables with identity matrix coefficients.",hint:"Standard: equalities, Canonical: tableau ready.",level:"advanced",codeExample:"Standard: Ax = b, Canonical: identity matrix for basic variables"},{question:"Why must all variables be non-negative in standard form?",shortAnswer:"The Simplex Method requires non-negative variables for basic feasible solutions.",explanation:"Non-negative variables ensure basic feasible solutions are valid and the method can move between corner points.",hint:"Basic feasible solutions need non-negative variables.",level:"advanced",codeExample:"x ≥ 0, y ≥ 0"},{question:"How do you handle a negative RHS in standard form?",shortAnswer:"Multiply the constraint by -1.",explanation:"If b < 0, multiply both sides by -1 and reverse the inequality direction.",hint:"Multiply by -1.",level:"intermediate",codeExample:"2x - y ≤ -3 → -2x + y ≥ 3"},{question:"What is the purpose of converting to standard form?",shortAnswer:"To enable the Simplex Method by creating a system of linear equations.",explanation:"Standard form converts inequalities to equalities, making the problem suitable for algebraic solution.",hint:"Enable Simplex Method.",level:"basic",codeExample:"Convert → Solve with Simplex"},{question:"What are the coefficients of slack variables in the objective function?",shortAnswer:"Zero (they don't affect the objective value).",explanation:"Slack variables represent unused resources and don't contribute to profit or cost.",hint:"Zero coefficients.",level:"intermediate",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"},{question:"What are the coefficients of surplus variables in the objective function?",shortAnswer:"Zero (they don't affect the objective value).",explanation:"Surplus variables represent excess resources and don't contribute to profit or cost.",hint:"Zero coefficients.",level:"intermediate",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"}],B=`TOPIC 1: STANDARD FORM OF AN LP PROBLEM\r
=======================================\r
\r
INTRODUCTION\r
------------\r
Standard form is a specific format for LP problems required by the \r
Simplex Method. It converts all constraints to equalities and \r
ensures all variables are non-negative.\r
\r
WHAT IS STANDARD FORM?\r
----------------------\r
Requirements:\r
1. Maximization objective\r
2. All constraints are equalities\r
3. All variables ≥ 0\r
4. Right-hand side (RHS) ≥ 0\r
\r
General Form:\r
Maximize Z = c₁x₁ + c₂x₂ + ... + cₙxₙ\r
Subject to:\r
a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ = b₁\r
a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ = b₂\r
...\r
x₁, x₂, ..., xₙ ≥ 0\r
\r
CONVERSION RULES\r
----------------\r
1. Minimization → Maximization:\r
   Min Z = c₁x₁ + c₂x₂\r
   → Max Z' = -c₁x₁ - c₂x₂\r
\r
2. ≤ Constraints:\r
   a₁x₁ + a₂x₂ ≤ b\r
   → a₁x₁ + a₂x₂ + s = b, s ≥ 0\r
   (s = slack variable)\r
\r
3. ≥ Constraints:\r
   a₁x₁ + a₂x₂ ≥ b\r
   → a₁x₁ + a₂x₂ - s = b, s ≥ 0\r
   (s = surplus variable)\r
\r
4. = Constraints:\r
   a₁x₁ + a₂x₂ = b\r
   → Keep as is\r
\r
5. Unrestricted Variables:\r
   x unrestricted → x = x₁ - x₂\r
   where x₁, x₂ ≥ 0\r
\r
6. Negative RHS:\r
   If b < 0, multiply by -1\r
   and reverse inequality direction\r
\r
EXAMPLE\r
-------\r
Original Problem:\r
Maximize Z = 3x + 2y\r
Subject to:\r
2x + y ≤ 10\r
x + 2y ≤ 8\r
x ≥ 0, y ≥ 0\r
\r
Standard Form:\r
Maximize Z = 3x + 2y + 0s₁ + 0s₂\r
Subject to:\r
2x + y + s₁ = 10\r
x + 2y + s₂ = 8\r
x, y, s₁, s₂ ≥ 0\r
\r
SLACK AND SURPLUS VARIABLES\r
---------------------------\r
Slack Variables (s ≥ 0):\r
- Added to ≤ constraints\r
- Represent unused resources\r
- Zero coefficient in objective\r
\r
Surplus Variables (s ≥ 0):\r
- Subtracted from ≥ constraints\r
- Represent excess over requirements\r
- Zero coefficient in objective\r
\r
WHY STANDARD FORM MATTERS\r
-------------------------\r
1. Required for Simplex Method\r
2. Creates system of equations\r
3. Enables algebraic solution\r
4. Foundation for tableaus\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting to convert minimization\r
2. Adding slack instead of surplus\r
3. Forgetting non-negativity for slack variables\r
4. Not handling unrestricted variables\r
\r
BEST PRACTICES\r
--------------\r
1. Check all four requirements\r
2. Use different variable names for slack/surplus\r
3. Verify RHS is non-negative\r
4. Keep track of variable types\r
\r
TEACHER'S NOTE\r
--------------\r
Standard form is the language of the Simplex Method. Understanding \r
how to convert problems to standard form is essential for applying \r
the method correctly."`,$=()=>{const[i,f]=t.useState("concept"),[g,j]=t.useState({}),[c,k]=t.useState(null),[x,N]=t.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Converting to Standard Form",problem:`Convert the following LP problem to standard form:
Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x ≥ 0, y ≥ 0`,solution:`Maximize Z = 3x + 2y + 0s₁ + 0s₂
Subject to:
2x + y + s₁ = 10
x + 2y + s₂ = 8
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Identify the type of problem
- Maximization problem
- All constraints are ≤
- All variables ≥ 0

Step 2: Convert inequalities to equalities
- For each ≤ constraint, add a slack variable
- 2x + y ≤ 10 → 2x + y + s₁ = 10
- x + 2y ≤ 8 → x + 2y + s₂ = 8

Step 3: Update the objective function
- Add slack variables with coefficient 0
- Z = 3x + 2y + 0s₁ + 0s₂

Step 4: Write in standard form
Maximize Z = 3x + 2y + 0s₁ + 0s₂
Subject to:
2x + y + s₁ = 10
x + 2y + s₂ = 8
x, y, s₁, s₂ ≥ 0`},{id:2,title:"Example 2: Minimization to Maximization",problem:`Convert the following LP problem to standard form:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x ≥ 0, y ≥ 0`,solution:`Maximize Z' = -4x - 3y
Subject to:
x + y - s₁ = 6
2x + y - s₂ = 8
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Convert minimization to maximization
- Minimize Z = 4x + 3y
- Equivalent to: Maximize Z' = -4x - 3y

Step 2: Convert ≥ constraints to equalities
- For each ≥ constraint, subtract a surplus variable
- x + y ≥ 6 → x + y - s₁ = 6
- 2x + y ≥ 8 → 2x + y - s₂ = 8

Step 3: Update the objective function
- Z' = -4x - 3y + 0s₁ + 0s₂

Step 4: Write in standard form
Maximize Z' = -4x - 3y + 0s₁ + 0s₂
Subject to:
x + y - s₁ = 6
2x + y - s₂ = 8
x, y, s₁, s₂ ≥ 0`},{id:3,title:"Example 3: Mixed Constraints",problem:`Convert the following LP problem to standard form:
Maximize Z = 5x + 7y
Subject to:
3x + 2y ≤ 18
2x + 4y ≥ 20
x + 3y = 15
x ≥ 0, y ≥ 0`,solution:`Maximize Z = 5x + 7y + 0s₁ + 0s₂
Subject to:
3x + 2y + s₁ = 18
2x + 4y - s₂ = 20
x + 3y = 15
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Identify constraint types
- 3x + 2y ≤ 18 → ≤ constraint
- 2x + 4y ≥ 20 → ≥ constraint
- x + 3y = 15 → equality constraint

Step 2: Convert each constraint
- For ≤: add slack variable
  3x + 2y + s₁ = 18
- For ≥: subtract surplus variable
  2x + 4y - s₂ = 20
- For =: keep as is
  x + 3y = 15

Step 3: Update objective function
- Z = 5x + 7y + 0s₁ + 0s₂

Step 4: Write in standard form
Maximize Z = 5x + 7y + 0s₁ + 0s₂
Subject to:
3x + 2y + s₁ = 18
2x + 4y - s₂ = 20
x + 3y = 15
x, y, s₁, s₂ ≥ 0`},{id:4,title:"Example 4: Unrestricted Variables",problem:`Convert the following LP problem to standard form with non-negative variables:
Maximize Z = 3x + 4y
Subject to:
x + 2y ≤ 10
x - y ≥ 4
x unrestricted, y ≥ 0`,solution:`Let x = x₁ - x₂, where x₁, x₂ ≥ 0
Maximize Z = 3(x₁ - x₂) + 4y
= 3x₁ - 3x₂ + 4y
Subject to:
(x₁ - x₂) + 2y ≤ 10 → x₁ - x₂ + 2y + s₁ = 10
(x₁ - x₂) - y ≥ 4 → x₁ - x₂ - y - s₂ = 4
x₁, x₂, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Handle unrestricted variable
- x is unrestricted (can be negative)
- Replace x with x₁ - x₂ where x₁, x₂ ≥ 0

Step 2: Rewrite the objective
- Z = 3x + 4y = 3(x₁ - x₂) + 4y
- Z = 3x₁ - 3x₂ + 4y

Step 3: Rewrite the constraints
- x + 2y ≤ 10 → (x₁ - x₂) + 2y ≤ 10
- x - y ≥ 4 → (x₁ - x₂) - y ≥ 4

Step 4: Convert to equalities
- x₁ - x₂ + 2y + s₁ = 10
- x₁ - x₂ - y - s₂ = 4

Step 5: Write in standard form
Maximize Z = 3x₁ - 3x₂ + 4y + 0s₁ + 0s₂
Subject to:
x₁ - x₂ + 2y + s₁ = 10
x₁ - x₂ - y - s₂ = 4
x₁, x₂, y, s₁, s₂ ≥ 0`}],M=[{id:1,title:"Convert to Standard Form",problem:`Convert to standard form:
Maximize Z = 2x + 3y
Subject to:
3x + 2y ≤ 12
x + 4y ≤ 8
x ≥ 0, y ≥ 0`,hint:"Add slack variables for each ≤ constraint.",solution:`Maximize Z = 2x + 3y + 0s₁ + 0s₂
Subject to:
3x + 2y + s₁ = 12
x + 4y + s₂ = 8
x, y, s₁, s₂ ≥ 0`},{id:2,title:"Minimization to Standard Form",problem:`Convert to standard form:
Minimize Z = 5x + 4y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x ≥ 0, y ≥ 0`,hint:"Convert minimization to maximization and subtract surplus variables.",solution:`Maximize Z' = -5x - 4y
Subject to:
x + 2y - s₁ = 10
3x + y - s₂ = 12
x, y, s₁, s₂ ≥ 0`},{id:3,title:"Mixed Constraints",problem:`Convert to standard form:
Maximize Z = 6x + 8y
Subject to:
2x + 3y ≤ 24
x + 5y ≥ 15
x + 2y = 10
x ≥ 0, y ≥ 0`,hint:"Handle ≤, ≥, and = constraints appropriately.",solution:`Maximize Z = 6x + 8y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 24
x + 5y - s₂ = 15
x + 2y = 10
x, y, s₁, s₂ ≥ 0`}],A=a=>{j(s=>({...s,[a]:!s[a]}))},z=()=>{const[a,s]=t.useState("max"),[n,E]=t.useState("le"),[l,q]=t.useState(2),[r,T]=t.useState(3),[m,d]=t.useState(12),p=()=>{let h="";return a==="max"?h+=`Maximize Z = ${l}x + ${r}y`:h+=`Maximize Z' = -${l}x - ${r}y`,n==="le"?h+=`
Subject to:
${l}x + ${r}y + s₁ = ${m}`:n==="ge"?h+=`
Subject to:
${l}x + ${r}y - s₁ = ${m}`:h+=`
Subject to:
${l}x + ${r}y = ${m}`,h+=`
x, y, s₁ ≥ 0`,h};return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Standard Form Converter"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsx("div",{children:e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Problem Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>s("max"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",a==="max"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Maximize"}),e.jsx("button",{onClick:()=>s("min"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",a==="min"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Minimize"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Constraint Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>E("le"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",n==="le"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≤"}),e.jsx("button",{onClick:()=>E("ge"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",n==="ge"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≥"}),e.jsx("button",{onClick:()=>E("eq"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",n==="eq"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"="})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient a (x)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:l,onChange:h=>q(Number(h.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:l})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient b (y)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:r,onChange:h=>T(Number(h.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:r})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Constant c"}),e.jsx("input",{type:"range",min:"1",max:"20",value:m,onChange:h=>d(Number(h.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:m})]})]})}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Standard Form"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:p()})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Rules Applied:"})}),e.jsxs("ul",{className:"list-disc list-inside text-xs text-gray-600 dark:text-gray-400 mt-1",children:[a==="min"&&e.jsx("li",{children:"Minimization converted to maximization with negative coefficients"}),n==="le"&&e.jsx("li",{children:"Added slack variable s₁ for ≤ constraint"}),n==="ge"&&e.jsx("li",{children:"Subtracted surplus variable s₁ for ≥ constraint"}),n==="eq"&&e.jsx("li",{children:"Kept equality constraint as is"}),e.jsx("li",{children:"All variables ≥ 0"})]})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Standard Form of an LP Problem"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to convert linear programming problems into standard form, a necessary step for applying the Simplex Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(a=>e.jsx("button",{onClick:()=>f(a.id),className:b("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is Standard Form?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Standard form is a specific format for LP problems that is required for the Simplex Method. It converts all inequality constraints into equalities and ensures all variables are non-negative. This algebraic form allows the Simplex Method to work systematically with a system of linear equations."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Standard Form Requirements"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Maximization objective"}),e.jsx("li",{children:"All constraints are equalities"}),e.jsx("li",{children:"All variables ≥ 0"}),e.jsx("li",{children:"Right-hand side (RHS) ≥ 0"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why Standard Form?"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Required for Simplex Method"}),e.jsx("li",{children:"Creates system of equations"}),e.jsx("li",{children:"Enables algebraic solution"}),e.jsx("li",{children:"Foundation for tableaus"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Convert to Standard Form"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1: Objective"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Convert minimization to maximization by multiplying by -1."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["Min Z = c₁x₁ + c₂x₂",e.jsx("br",{}),"→ Max Z' = -c₁x₁ - c₂x₂"]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2: Constraints"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Convert inequalities to equalities using slack/surplus variables."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["≤ → add slack (+s)",e.jsx("br",{}),"≥ → subtract surplus (-s)",e.jsx("br",{}),"= → keep as is"]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3: Variables"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Ensure all variables ≥ 0. Handle unrestricted variables."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["x unrestricted → x = x₁ - x₂",e.jsx("br",{}),"where x₁, x₂ ≥ 0"]})]})]})]}),e.jsx(z,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Converting to Standard Form"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always check RHS is non-negative"}),e.jsx("li",{children:"Use different variable names for slack/surplus"}),e.jsx("li",{children:"Keep track of variable types (≤, ≥, =)"}),e.jsx("li",{children:"Verify all variables have non-negativity constraints"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting to convert minimization"}),e.jsx("li",{children:"Adding surplus instead of slack"}),e.jsx("li",{children:"Forgetting non-negativity for slack variables"}),e.jsx("li",{children:"Not handling unrestricted variables"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Objective is maximization"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints are equalities"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All variables ≥ 0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"RHS values non-negative"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Slack/surplus variables identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Unrestricted variables handled"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(a=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Original Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Standard Form"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>A(a.id),className:"px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-300",children:g[a.id]?"Hide Conversion Steps":"Show Conversion Steps"})}),g[a.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Conversion Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.detailedSolution})]})]},`example-${a.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:M.map(a=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>k(c===a.id?null:a.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:c===a.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>N(x===a.id?null:a.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:x===a.id?"Hide Hint":"Show Hint"})]}),x===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",a.hint]})}),c===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:a.solution})})]},a.id))})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6 border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h4",{className:"font-semibold text-indigo-700 dark:text-indigo-400 mb-2",children:"💡 Tips for Converting to Standard Form"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify constraint types:"})," ≤, ≥, or ="]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Add slack for ≤:"})," +s"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Subtract surplus for ≥:"})," -s"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Minimization becomes maximization:"})," multiply by -1"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"All variables must be ≥ 0:"})," handle unrestricted"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(P,{title:"Standard Form of LP Problems FAQs",questions:D})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{content:B,title:"Standard Form of an LP Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(W,{note:"Standard form is the language of the Simplex Method. I tell my students that learning to convert problems to standard form is like learning grammar before writing essays - it's essential for clear communication. The key is understanding the rules: maximization objective, equality constraints, and non-negative variables. Once students master this conversion, the Simplex Method becomes much more approachable."})})]})})},ie=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),G=[{question:"What is a slack variable?",shortAnswer:"A non-negative variable added to a ≤ constraint to convert it to an equality.",explanation:"Slack variables represent unused resources. For constraint a₁x₁ + a₂x₂ ≤ b, slack s = b - (a₁x₁ + a₂x₂), with s ≥ 0.",hint:"Added to ≤ constraints.",level:"basic",codeExample:"2x + y ≤ 10 → 2x + y + s = 10, s ≥ 0"},{question:"What do slack variables represent in real-world problems?",shortAnswer:"Unused resources or idle capacity.",explanation:"Slack variables measure how much of a resource is left unused at a given solution. They represent excess capacity that could be used.",hint:"Unused capacity.",level:"intermediate",codeExample:"s₁ = unused labor hours, s₂ = unused machine hours"},{question:"What is the coefficient of a slack variable in the objective function?",shortAnswer:"Zero.",explanation:"Slack variables don't contribute to profit or cost. They are added only to convert constraints to equalities.",hint:"Zero coefficient.",level:"basic",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"},{question:"Why must slack variables be non-negative?",shortAnswer:"Resource usage cannot exceed availability, so slack ≥ 0.",explanation:"Since usage ≤ availability, slack = availability - usage ≥ 0. Negative slack would mean using more than available.",hint:"Cannot use more than available.",level:"intermediate",codeExample:"s = 10 - (2x + y) ≥ 0"},{question:"How many slack variables are needed?",shortAnswer:"One for each ≤ constraint.",explanation:"Each ≤ constraint requires one slack variable to convert it to an equality.",hint:"One per ≤ constraint.",level:"basic",codeExample:"3 constraints → 3 slack variables"},{question:"What is the difference between slack and surplus variables?",shortAnswer:"Slack is added to ≤ constraints; surplus is subtracted from ≥ constraints.",explanation:"Both convert inequalities to equalities. Slack represents unused resources, surplus represents excess over requirements.",hint:"Slack for ≤, surplus for ≥.",level:"intermediate",codeExample:"≤ → +s, ≥ → -s"},{question:"What happens to slack variables at the optimal solution?",shortAnswer:"Some may be zero (binding constraints), some may be positive (non-binding).",explanation:"At optimality, slack variables indicate which resources are fully utilized (slack = 0) and which have unused capacity (slack > 0).",hint:"Zero = fully utilized, positive = unused capacity.",level:"advanced",codeExample:"s₁ = 0 (fully utilized), s₂ = 10 (10 units slack)"},{question:"What is the initial basic feasible solution using slack variables?",shortAnswer:"Set all original variables to zero; slack variables equal RHS values.",explanation:"The initial basic feasible solution is: x = 0, y = 0, s₁ = b₁, s₂ = b₂, ... This is always feasible.",hint:"Original variables = 0, slack = RHS.",level:"advanced",codeExample:"x = 0, y = 0, s₁ = 10, s₂ = 8"},{question:"Are slack variables part of the final optimal solution?",shortAnswer:"Yes, their values indicate resource utilization.",explanation:"At optimality, slack variables show how much of each resource is unused. This information is valuable for sensitivity analysis.",hint:"Yes, they show unused resources.",level:"intermediate",codeExample:"s₁ = 0, s₂ = 10 → resource 1 fully used, resource 2 has slack"},{question:"What does a zero slack variable indicate?",shortAnswer:"The corresponding resource is fully utilized (binding constraint).",explanation:"When slack = 0, the constraint is binding at the optimal solution. The resource is completely used up.",hint:"Fully utilized resource.",level:"intermediate",codeExample:"s₁ = 0 → labor fully utilized"},{question:"What does a positive slack variable indicate?",shortAnswer:"The corresponding resource has unused capacity.",explanation:"When slack > 0, the constraint is non-binding. The resource is not fully utilized.",hint:"Unused capacity.",level:"intermediate",codeExample:"s₂ = 10 → 10 units of machine time unused"},{question:"How do you write the objective function with slack variables?",shortAnswer:"Add slack variables with zero coefficients.",explanation:"Since slack variables don't affect the objective value, they are added with coefficient 0.",hint:"Zero coefficients.",level:"basic",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"},{question:"What is the role of slack variables in the simplex tableau?",shortAnswer:"They form the initial basis and are part of the tableau columns.",explanation:"Slack variables are the basic variables in the initial simplex tableau, forming an identity matrix.",hint:"Form the initial basis.",level:"advanced",codeExample:"Columns for s₁, s₂ form identity matrix"},{question:"Can slack variables be basic variables?",shortAnswer:"Yes, they are the initial basic variables.",explanation:"Slack variables start as basic variables (with value RHS) and may leave the basis during simplex iterations.",hint:"Initial basic variables.",level:"advanced",codeExample:"s₁ = 10, s₂ = 8 (basic variables)"},{question:"What happens to slack variables when a constraint is binding?",shortAnswer:"The slack variable becomes zero.",explanation:"When a constraint is binding, LHS = RHS, so slack = 0. The resource is fully utilized.",hint:"Binding constraint → slack = 0.",level:"intermediate",codeExample:"2x + y = 10 → s₁ = 0"},{question:"What is the economic interpretation of slack variables?",shortAnswer:"They represent idle resources or excess capacity.",explanation:"Slack variables tell managers how much of each resource is not being used. This can indicate opportunities for additional production.",hint:"Idle resources.",level:"intermediate",codeExample:"s₁ = idle labor hours, s₂ = unused materials"},{question:"Why do we need slack variables in the Simplex Method?",shortAnswer:"To convert inequalities to equalities for algebraic solution.",explanation:"The Simplex Method requires equality constraints to work with basic feasible solutions and perform row operations.",hint:"Convert to equalities.",level:"intermediate",codeExample:"Inequalities → equalities → simplex tableau"},{question:"What is the difference between a slack variable and a regular variable?",shortAnswer:"Slack variables are added artificially and have zero objective coefficients.",explanation:"Regular variables represent actual decisions. Slack variables represent unused resources and have no objective value.",hint:"Artificial vs. decision variables.",level:"intermediate",codeExample:"x, y = decision variables, s₁, s₂ = slack variables"}],K=`TOPIC 2: SLACK VARIABLES\r
========================\r
\r
INTRODUCTION\r
------------\r
Slack variables are non-negative variables added to ≤ constraints \r
to convert them into equalities. They represent unused resources \r
and are essential for the Simplex Method.\r
\r
WHAT ARE SLACK VARIABLES?\r
-------------------------\r
For constraint: a₁x₁ + a₂x₂ ≤ b\r
Add slack variable s ≥ 0:\r
a₁x₁ + a₂x₂ + s = b\r
where s = b - (a₁x₁ + a₂x₂)\r
\r
KEY PROPERTIES\r
--------------\r
1. Non-negative: s ≥ 0\r
2. One per ≤ constraint\r
3. Zero coefficient in objective\r
4. Represent unused resources\r
\r
HOW TO ADD SLACK VARIABLES\r
--------------------------\r
Step 1: Identify ≤ constraints\r
Step 2: Add one slack variable per constraint\r
Step 3: Write as equality with slack variable\r
Step 4: Add to objective with coefficient 0\r
\r
EXAMPLE\r
-------\r
Original:\r
2x + y ≤ 10\r
x + 2y ≤ 8\r
\r
With Slack Variables:\r
2x + y + s₁ = 10\r
x + 2y + s₂ = 8\r
s₁, s₂ ≥ 0\r
\r
INTERPRETATION\r
--------------\r
s₁ = 10 - (2x + y) → unused resource 1\r
s₂ = 8 - (x + 2y) → unused resource 2\r
\r
At optimal solution (4, 2):\r
s₁ = 10 - (8 + 2) = 0 (fully utilized)\r
s₂ = 8 - (4 + 4) = 0 (fully utilized)\r
\r
INITIAL BASIC SOLUTION\r
----------------------\r
Set original variables to zero:\r
x = 0, y = 0\r
s₁ = b₁, s₂ = b₂, ...\r
\r
This is always a feasible solution.\r
\r
ROLE IN SIMPLEX METHOD\r
----------------------\r
1. Convert inequalities to equalities\r
2. Form initial basis (identity matrix)\r
3. Represent unused resources\r
4. Indicate binding constraints\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting non-negativity\r
2. Adding slack to ≥ constraints\r
3. Giving slack variables objective coefficients\r
4. Confusing slack with surplus\r
\r
BEST PRACTICES\r
--------------\r
1. Use different names (s₁, s₂, s₃)\r
2. Remember zero objective coefficients\r
3. Interpret slack as unused resources\r
4. Check non-negativity\r
\r
TEACHER'S NOTE\r
--------------\r
Slack variables are the bridge between inequalities and equalities. \r
They represent real unused capacity that managers can use for \r
decision-making. When slack is zero, the resource is fully utilized; \r
when positive, there's room for growth."`,_=()=>{const[i,f]=t.useState("concept"),[g,j]=t.useState({}),[c,k]=t.useState(null),[x,N]=t.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Basic Slack Variables",problem:`Convert to standard form using slack variables:
Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x ≥ 0, y ≥ 0`,solution:`Slack variables s₁ and s₂ added:
Maximize Z = 3x + 2y + 0s₁ + 0s₂
Subject to:
2x + y + s₁ = 10
x + 2y + s₂ = 8
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Identify constraints with ≤
Constraint 1: 2x + y ≤ 10
Constraint 2: x + 2y ≤ 8

Step 2: Add slack variables
For each ≤ constraint, add a non-negative slack variable:
2x + y + s₁ = 10 (s₁ ≥ 0)
x + 2y + s₂ = 8 (s₂ ≥ 0)

Step 3: Update objective function
Slack variables have zero coefficients:
Z = 3x + 2y + 0s₁ + 0s₂

Step 4: Interpret slack variables
s₁ = 10 - (2x + y) → unused labor
s₂ = 8 - (x + 2y) → unused machine time`},{id:2,title:"Example 2: Slack Variables in Production",problem:`A factory produces chairs (x) and tables (y).
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120 (Labor hours)
3x + 2y ≤ 90 (Wood units)
x ≥ 0, y ≥ 0

Convert to standard form and interpret slack variables.`,solution:`Maximize Z = 40x + 50y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 120
3x + 2y + s₂ = 90
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Identify resources
- Labor: 2x + 3y ≤ 120
- Wood: 3x + 2y ≤ 90

Step 2: Add slack variables
s₁ = 120 - (2x + 3y) → unused labor hours
s₂ = 90 - (3x + 2y) → unused wood units

Step 3: Write in standard form
Maximize Z = 40x + 50y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 120
3x + 2y + s₂ = 90
x, y, s₁, s₂ ≥ 0

Step 4: At optimal solution (0, 40):
s₁ = 120 - 0 - 120 = 0 (labor fully utilized)
s₂ = 90 - 0 - 80 = 10 (10 wood units slack)`},{id:3,title:"Example 3: Slack Variables with Three Constraints",problem:`Convert to standard form:
Maximize Z = 5x + 4y
Subject to:
3x + 2y ≤ 18
x + 4y ≤ 16
2x + y ≤ 12
x ≥ 0, y ≥ 0`,solution:`Maximize Z = 5x + 4y + 0s₁ + 0s₂ + 0s₃
Subject to:
3x + 2y + s₁ = 18
x + 4y + s₂ = 16
2x + y + s₃ = 12
x, y, s₁, s₂, s₃ ≥ 0`,detailedSolution:`Step 1: Identify all ≤ constraints
Constraint 1: 3x + 2y ≤ 18
Constraint 2: x + 4y ≤ 16
Constraint 3: 2x + y ≤ 12

Step 2: Add slack variables
s₁ = 18 - (3x + 2y)
s₂ = 16 - (x + 4y)
s₃ = 12 - (2x + y)

Step 3: Write in standard form
Maximize Z = 5x + 4y + 0s₁ + 0s₂ + 0s₃
Subject to:
3x + 2y + s₁ = 18
x + 4y + s₂ = 16
2x + y + s₃ = 12
x, y, s₁, s₂, s₃ ≥ 0

Step 4: Interpret
Each slack variable represents unused capacity of a resource.`},{id:4,title:"Example 4: Slack Variables in Real-World Context",problem:`A bakery produces cakes (x) and pastries (y).
Maximize Z = 15x + 10y
Subject to:
2x + y ≤ 50 (Flour kg)
3x + 2y ≤ 60 (Labor hours)
x + 2y ≤ 40 (Sugar kg)
x ≥ 0, y ≥ 0

Convert to standard form and explain what each slack variable means.`,solution:`Maximize Z = 15x + 10y + 0s₁ + 0s₂ + 0s₃
Subject to:
2x + y + s₁ = 50
3x + 2y + s₂ = 60
x + 2y + s₃ = 40
x, y, s₁, s₂, s₃ ≥ 0`,detailedSolution:`Step 1: Identify resources
- Flour: 2x + y ≤ 50
- Labor: 3x + 2y ≤ 60
- Sugar: x + 2y ≤ 40

Step 2: Add slack variables
s₁ = 50 - (2x + y) → unused flour (kg)
s₂ = 60 - (3x + 2y) → unused labor (hours)
s₃ = 40 - (x + 2y) → unused sugar (kg)

Step 3: Standard form
Maximize Z = 15x + 10y + 0s₁ + 0s₂ + 0s₃
Subject to:
2x + y + s₁ = 50
3x + 2y + s₂ = 60
x + 2y + s₃ = 40
x, y, s₁, s₂, s₃ ≥ 0

Step 4: Business interpretation
- s₁: Extra flour that could be used for more production
- s₂: Idle labor hours
- s₃: Unused sugar inventory`}],M=[{id:1,title:"Add Slack Variables",problem:`Convert to standard form by adding slack variables:
Maximize Z = 2x + 3y
Subject to:
4x + y ≤ 12
x + 3y ≤ 9
x ≥ 0, y ≥ 0`,hint:"Add one slack variable for each ≤ constraint.",solution:`Maximize Z = 2x + 3y + 0s₁ + 0s₂
Subject to:
4x + y + s₁ = 12
x + 3y + s₂ = 9
x, y, s₁, s₂ ≥ 0`},{id:2,title:"Slack Variables with Three Constraints",problem:`Convert to standard form:
Maximize Z = 5x + 6y
Subject to:
2x + 3y ≤ 24
x + y ≤ 10
3x + 2y ≤ 18
x ≥ 0, y ≥ 0`,hint:"Add three slack variables, one for each constraint.",solution:`Maximize Z = 5x + 6y + 0s₁ + 0s₂ + 0s₃
Subject to:
2x + 3y + s₁ = 24
x + y + s₂ = 10
3x + 2y + s₃ = 18
x, y, s₁, s₂, s₃ ≥ 0`},{id:3,title:"Interpret Slack Variables",problem:`A factory produces two products. The LP problem is:
Maximize Z = 4x + 5y
Subject to:
2x + 3y ≤ 100
4x + y ≤ 80
x ≥ 0, y ≥ 0

Convert to standard form and explain what each slack variable represents.`,hint:"Identify what each resource represents and what the slack variable measures.",solution:`Maximize Z = 4x + 5y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 100
4x + y + s₂ = 80
x, y, s₁, s₂ ≥ 0
s₁: unused resource 1, s₂: unused resource 2`}],A=a=>{j(s=>({...s,[a]:!s[a]}))},z=()=>{const[a,s]=t.useState(2),[n,E]=t.useState(3),[l,q]=t.useState(12),[r,T]=t.useState(3),[m,d]=t.useState(2),[p,h]=t.useState(18),H=(o,C)=>{const F=l-(a*o+n*C),O=p-(r*o+m*C);return{s1:F,s2:O}},[y,Z]=t.useState(2),[v,R]=t.useState(3),u=H(y,v);return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Slack Variable Calculator"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 1: ",a,"x + ",n,"y ≤ ",l]}),e.jsx("input",{type:"range",min:"1",max:"10",value:a,onChange:o=>s(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 2: ",r,"x + ",m,"y ≤ ",p]}),e.jsx("input",{type:"range",min:"1",max:"10",value:r,onChange:o=>T(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["x value: ",y]}),e.jsx("input",{type:"range",min:"0",max:"10",value:y,onChange:o=>Z(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["y value: ",v]}),e.jsx("input",{type:"range",min:"0",max:"10",value:v,onChange:o=>R(Number(o.target.value)),className:"w-full"})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Slack Variables:"})}),e.jsxs("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:["s₁ = ",l," - (",a,"×",y," + ",n,"×",v,") = ",u.s1.toFixed(1)]}),e.jsxs("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:["s₂ = ",p," - (",r,"×",y," + ",m,"×",v,") = ",u.s2.toFixed(1)]})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Standard Form"}),e.jsxs("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:["Maximize Z = c₁x + c₂y + 0s₁ + 0s₂ Subject to:",a,"x + ",n,"y + s₁ = ",l,r,"x + ",m,"y + s₂ = ",p,"x, y, s₁, s₂ ≥ 0"]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Interpretation:"})}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["s₁ = ",u.s1.toFixed(1)," → ",u.s1>=0?"Unused capacity":"Infeasible (negative slack)"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["s₂ = ",u.s2.toFixed(1)," → ",u.s2>=0?"Unused capacity":"Infeasible (negative slack)"]})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Slack Variables"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn about slack variables, their purpose in converting ≤ constraints to equalities, and their interpretation in the Simplex Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(a=>e.jsx("button",{onClick:()=>f(a.id),className:b("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-green-600 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Slack Variables?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:'Slack variables are non-negative variables added to ≤ constraints to convert them into equalities. They represent the unused or "slack" capacity of resources. In the Simplex Method, slack variables are essential for creating the initial basic feasible solution.'}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Convert ≤ to ="}),e.jsx("li",{children:"Represent unused resources"}),e.jsx("li",{children:"Non-negative by definition"}),e.jsx("li",{children:"Zero coefficient in objective"}),e.jsx("li",{children:"Initial basic variables"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why They Matter"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Enable standard form"}),e.jsx("li",{children:"Create initial feasible solution"}),e.jsx("li",{children:"Identify unused capacity"}),e.jsx("li",{children:"Foundation for simplex tableau"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How Slack Variables Work"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Identify ≤ constraints"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"2x + y ≤ 10"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Add slack variable"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"2x + y + s₁ = 10"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Interpret as unused capacity"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"s₁ = 10 - (2x + y)"})]})]})]}),e.jsx(z,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Slack Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always use non-negative slack variables"}),e.jsx("li",{children:"Slack variables have zero objective coefficients"}),e.jsx("li",{children:"Each ≤ constraint gets one slack variable"}),e.jsx("li",{children:"Slack variables measure unused resources"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting non-negativity for slack variables"}),e.jsx("li",{children:"Adding slack to ≥ constraints"}),e.jsx("li",{children:"Giving slack variables objective coefficients"}),e.jsx("li",{children:"Confusing slack with surplus"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"≤ constraints identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Slack variables added correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Slack variables ≥ 0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Zero objective coefficients"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Interpretation of slack understood"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Ready for simplex tableau"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(a=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Original Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"With Slack Variables"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>A(a.id),className:"px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300",children:g[a.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),g[a.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.detailedSolution})]})]},`example-${a.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:M.map(a=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>k(c===a.id?null:a.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:c===a.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>N(x===a.id?null:a.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:x===a.id?"Hide Hint":"Show Hint"})]}),x===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",a.hint]})}),c===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:a.solution})})]},a.id))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"💡 Tips for Working with Slack Variables"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify ≤ constraints:"})," Each needs a slack variable"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use different names:"})," s₁, s₂, s₃ for different constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Remember non-negativity:"})," All slack variables ≥ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Zero objective coefficients:"})," Slack variables don't affect Z"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Interpret as unused capacity:"})," Helps understand the solution"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(P,{title:"Slack Variables FAQs",questions:G})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{content:K,title:"Slack Variables",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(W,{note:"Slack variables are the bridge between inequalities and equalities. I tell my students that slack variables are like 'measuring sticks' for unused resources. The key insight is that slack variables are not just mathematical tools - they represent real unused capacity that managers can see and potentially use. When a slack variable is zero, the resource is fully utilized. When it's positive, there's room for growth. This interpretation makes slack variables meaningful beyond just the algebra."})})]})})},ne=Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})),Y=[{question:"What is a surplus variable?",shortAnswer:"A non-negative variable subtracted from a ≥ constraint to convert it to an equality.",explanation:"Surplus variables represent excess over requirements. For constraint a₁x₁ + a₂x₂ ≥ b, surplus s = (a₁x₁ + a₂x₂) - b, with s ≥ 0.",hint:"Subtracted from ≥ constraints.",level:"basic",codeExample:"x + y ≥ 6 → x + y - s = 6, s ≥ 0"},{question:"What do surplus variables represent in real-world problems?",shortAnswer:"Excess over minimum requirements.",explanation:"Surplus variables measure how much a solution exceeds the minimum requirements. They represent 'extra' production, nutrients, or quality.",hint:"Excess over requirements.",level:"intermediate",codeExample:"s₁ = excess protein, s₂ = excess carbohydrates"},{question:"What is the difference between slack and surplus variables?",shortAnswer:"Slack is added to ≤ constraints; surplus is subtracted from ≥ constraints.",explanation:"Both convert inequalities to equalities. Slack represents unused resources, surplus represents excess over requirements.",hint:"Slack for ≤, surplus for ≥.",level:"intermediate",codeExample:"≤ → +s, ≥ → -s"},{question:"What is the coefficient of a surplus variable in the objective function?",shortAnswer:"Zero.",explanation:"Surplus variables don't contribute to profit or cost. They are only added to convert constraints to equalities.",hint:"Zero coefficient.",level:"basic",codeExample:"Z = 3x + 2y + 0s₁ + 0s₂"},{question:"Why must surplus variables be non-negative?",shortAnswer:"Excess over requirements cannot be negative.",explanation:"Since LHS ≥ RHS, surplus = LHS - RHS ≥ 0. Negative surplus would mean not meeting the requirement.",hint:"Cannot have negative excess.",level:"intermediate",codeExample:"s = (x + y) - 6 ≥ 0"},{question:"How many surplus variables are needed?",shortAnswer:"One for each ≥ constraint.",explanation:"Each ≥ constraint requires one surplus variable to convert it to an equality.",hint:"One per ≥ constraint.",level:"basic",codeExample:"3 constraints → 3 surplus variables"},{question:"What happens to surplus variables at the optimal solution?",shortAnswer:"They may be zero (binding constraints) or positive (excess).",explanation:"At optimality, surplus variables indicate which constraints are exactly met (surplus = 0) and which have excess (surplus > 0).",hint:"Zero = exactly met, positive = excess.",level:"advanced",codeExample:"s₁ = 0 (exactly met), s₂ = 5 (5 units excess)"},{question:"What is the initial basic feasible solution with surplus variables?",shortAnswer:"Surplus variables alone cannot form an initial feasible solution.",explanation:"Since surplus variables are subtracted, setting original variables to zero gives negative surplus. Artificial variables are needed for initial solution.",hint:"Need artificial variables.",level:"advanced",codeExample:"x = 0, y = 0 → s₁ = -6 (infeasible)"},{question:"Why do surplus variables require artificial variables?",shortAnswer:"They cannot form an initial basic feasible solution on their own.",explanation:"With only surplus variables, the initial solution is infeasible (negative values). Artificial variables are added to create a feasible starting point.",hint:"Need artificial variables for feasibility.",level:"advanced",codeExample:"x + y - s₁ = 6 → with x=0,y=0, s₁=-6 (infeasible)"},{question:"What does a zero surplus variable indicate?",shortAnswer:"The corresponding constraint is exactly met (binding).",explanation:"When surplus = 0, LHS = RHS. The constraint is binding at the optimal solution.",hint:"Exactly met requirement.",level:"intermediate",codeExample:"s₁ = 0 → protein requirement exactly met"},{question:"What does a positive surplus variable indicate?",shortAnswer:"The corresponding requirement is exceeded.",explanation:"When surplus > 0, LHS > RHS. The constraint is non-binding with excess capacity.",hint:"Exceeded requirement.",level:"intermediate",codeExample:"s₂ = 5 → 5 units excess carbohydrates"},{question:"How do you write the objective function with surplus variables?",shortAnswer:"Add surplus variables with zero coefficients.",explanation:"Since surplus variables don't affect the objective value, they are added with coefficient 0.",hint:"Zero coefficients.",level:"basic",codeExample:"Z' = -4x - 3y + 0s₁ + 0s₂"},{question:"What is the difference between slack and surplus in terms of inequality direction?",shortAnswer:"Slack: LHS ≤ RHS, Surplus: LHS ≥ RHS.",explanation:"Slack measures how much less than the RHS. Surplus measures how much greater than the RHS.",hint:"Slack = RHS - LHS, Surplus = LHS - RHS.",level:"intermediate",codeExample:"Slack: 10 - (2x+y), Surplus: (x+y) - 6"},{question:"What is the economic interpretation of surplus variables?",shortAnswer:"They represent excess production or over-fulfillment of requirements.",explanation:"Surplus variables tell managers how much they are exceeding minimum requirements. This can indicate inefficiency or quality above standards.",hint:"Excess over minimums.",level:"intermediate",codeExample:"s₁ = excess units produced, s₂ = excess quality"},{question:"Why do we need surplus variables in the Simplex Method?",shortAnswer:"To convert ≥ constraints to equalities for algebraic solution.",explanation:"The Simplex Method requires equality constraints to work with basic feasible solutions and perform row operations.",hint:"Convert to equalities.",level:"intermediate",codeExample:"Inequalities → equalities → simplex tableau"},{question:"What is the relationship between surplus variables and the Big-M Method?",shortAnswer:"Surplus variables require artificial variables in the Big-M Method.",explanation:"Since surplus variables alone don't provide a feasible starting solution, artificial variables are added with a large penalty (M) in the Big-M Method.",hint:"Need Big-M for ≥ constraints.",level:"advanced",codeExample:"Minimize M × artificial variables"},{question:"What is the difference between a surplus variable and a regular variable?",shortAnswer:"Surplus variables are added artificially and have zero objective coefficients.",explanation:"Regular variables represent actual decisions. Surplus variables represent excess over requirements and have no objective value.",hint:"Artificial vs. decision variables.",level:"intermediate",codeExample:"x, y = decision variables, s₁, s₂ = surplus variables"}],X=`TOPIC 3: SURPLUS VARIABLES\r
==========================\r
\r
INTRODUCTION\r
------------\r
Surplus variables are non-negative variables subtracted from ≥ \r
constraints to convert them into equalities. They represent the \r
excess over minimum requirements.\r
\r
WHAT ARE SURPLUS VARIABLES?\r
---------------------------\r
For constraint: a₁x₁ + a₂x₂ ≥ b\r
Subtract surplus variable s ≥ 0:\r
a₁x₁ + a₂x₂ - s = b\r
where s = (a₁x₁ + a₂x₂) - b\r
\r
KEY PROPERTIES\r
--------------\r
1. Non-negative: s ≥ 0\r
2. One per ≥ constraint\r
3. Zero coefficient in objective\r
4. Represent excess over requirements\r
\r
HOW TO ADD SURPLUS VARIABLES\r
----------------------------\r
Step 1: Identify ≥ constraints\r
Step 2: Subtract one surplus variable per constraint\r
Step 3: Write as equality with surplus variable\r
Step 4: Add to objective with coefficient 0\r
\r
EXAMPLE\r
-------\r
Original:\r
x + y ≥ 6\r
2x + y ≥ 8\r
\r
With Surplus Variables:\r
x + y - s₁ = 6\r
2x + y - s₂ = 8\r
s₁, s₂ ≥ 0\r
\r
INTERPRETATION\r
--------------\r
s₁ = (x + y) - 6 → excess over requirement 1\r
s₂ = (2x + y) - 8 → excess over requirement 2\r
\r
At optimal solution (4, 2):\r
s₁ = 6 - 6 = 0 (exactly met)\r
s₂ = 10 - 8 = 2 (2 units excess)\r
\r
SLACK VS SURPLUS\r
----------------\r
Slack Variables:\r
- Used for ≤ constraints\r
- Added to convert to equality\r
- s = RHS - LHS\r
- Represents UNUSED resources\r
\r
Surplus Variables:\r
- Used for ≥ constraints\r
- Subtracted to convert to equality\r
- s = LHS - RHS\r
- Represents EXCESS over requirements\r
\r
INITIAL FEASIBLE SOLUTION\r
-------------------------\r
Surplus variables alone cannot form an initial feasible solution.\r
Artificial variables are needed to get started.\r
Example: x = 0, y = 0 → s₁ = -6 (infeasible)\r
\r
ROLE IN BIG-M METHOD\r
--------------------\r
1. ≥ constraints require surplus variables\r
2. Surplus variables require artificial variables\r
3. Artificial variables penalized with M\r
4. Big-M Method handles ≥ and = constraints\r
\r
COMMON MISTAKES\r
---------------\r
1. Adding instead of subtracting surplus\r
2. Forgetting non-negativity\r
3. Confusing slack and surplus\r
4. Not converting minimization to maximization\r
\r
BEST PRACTICES\r
--------------\r
1. Use different names (s₁, s₂, s₃)\r
2. Remember zero objective coefficients\r
3. Interpret surplus as excess\r
4. Check non-negativity\r
\r
TEACHER'S NOTE\r
--------------\r
Surplus variables are the mirror image of slack variables. \r
Surplus measures 'how much extra' while slack measures \r
'how much is left over'. Remember: slack is added (+), \r
surplus is subtracted (-)."`,Q=()=>{const[i,f]=t.useState("concept"),[g,j]=t.useState({}),[c,k]=t.useState(null),[x,N]=t.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Basic Surplus Variables",problem:`Convert to standard form using surplus variables:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x ≥ 0, y ≥ 0`,solution:`Maximize Z' = -4x - 3y
Subject to:
x + y - s₁ = 6
2x + y - s₂ = 8
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Convert minimization to maximization
Min Z = 4x + 3y → Max Z' = -4x - 3y

Step 2: Identify ≥ constraints
Constraint 1: x + y ≥ 6
Constraint 2: 2x + y ≥ 8

Step 3: Add surplus variables
For each ≥ constraint, subtract a non-negative surplus variable:
x + y - s₁ = 6 (s₁ ≥ 0)
2x + y - s₂ = 8 (s₂ ≥ 0)

Step 4: Update objective function
Z' = -4x - 3y + 0s₁ + 0s₂

Step 5: Interpret surplus variables
s₁ = (x + y) - 6 → excess over requirement 1
s₂ = (2x + y) - 8 → excess over requirement 2`},{id:2,title:"Example 2: Surplus Variables in Diet Problem",problem:`A dietitian plans a meal:
Minimize Z = 20x + 30y
Subject to:
4x + 3y ≥ 24 (Protein)
3x + 5y ≥ 18 (Carbs)
x ≥ 0, y ≥ 0

Convert to standard form and interpret surplus variables.`,solution:`Maximize Z' = -20x - 30y
Subject to:
4x + 3y - s₁ = 24
3x + 5y - s₂ = 18
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Convert minimization to maximization
Min Z = 20x + 30y → Max Z' = -20x - 30y

Step 2: Identify requirements
- Protein: 4x + 3y ≥ 24
- Carbohydrates: 3x + 5y ≥ 18

Step 3: Add surplus variables
s₁ = (4x + 3y) - 24 → surplus protein
s₂ = (3x + 5y) - 18 → surplus carbs

Step 4: Write in standard form
Maximize Z' = -20x - 30y + 0s₁ + 0s₂
Subject to:
4x + 3y - s₁ = 24
3x + 5y - s₂ = 18
x, y, s₁, s₂ ≥ 0

Step 5: At optimal solution (6, 0):
s₁ = 4(6) + 3(0) - 24 = 0 (protein exactly met)
s₂ = 3(6) + 5(0) - 18 = 0 (carbs exactly met)`},{id:3,title:"Example 3: Mixed Constraints with Surplus",problem:`Convert to standard form:
Maximize Z = 5x + 7y
Subject to:
2x + 3y ≤ 18
x + 4y ≥ 12
3x + 2y ≥ 10
x ≥ 0, y ≥ 0`,solution:`Maximize Z = 5x + 7y + 0s₁ + 0s₂ + 0s₃
Subject to:
2x + 3y + s₁ = 18
x + 4y - s₂ = 12
3x + 2y - s₃ = 10
x, y, s₁, s₂, s₃ ≥ 0`,detailedSolution:`Step 1: Identify constraint types
- 2x + 3y ≤ 18 → ≤ constraint (add slack)
- x + 4y ≥ 12 → ≥ constraint (subtract surplus)
- 3x + 2y ≥ 10 → ≥ constraint (subtract surplus)

Step 2: Convert each constraint
2x + 3y + s₁ = 18 (s₁ ≥ 0)
x + 4y - s₂ = 12 (s₂ ≥ 0)
3x + 2y - s₃ = 10 (s₃ ≥ 0)

Step 3: Update objective function
Z = 5x + 7y + 0s₁ + 0s₂ + 0s₃

Step 4: Interpret
s₁ = 18 - (2x + 3y) → unused resource
s₂ = (x + 4y) - 12 → surplus requirement 2
s₃ = (3x + 2y) - 10 → surplus requirement 3`},{id:4,title:"Example 4: Real-World Surplus Variables",problem:`A company must meet minimum production targets:
Minimize Z = 8x + 10y
Subject to:
3x + 2y ≥ 30 (Minimum production)
2x + 5y ≥ 40 (Minimum quality)
x ≥ 0, y ≥ 0

Convert to standard form and explain surplus variables.`,solution:`Maximize Z' = -8x - 10y
Subject to:
3x + 2y - s₁ = 30
2x + 5y - s₂ = 40
x, y, s₁, s₂ ≥ 0`,detailedSolution:`Step 1: Convert minimization to maximization
Min Z = 8x + 10y → Max Z' = -8x - 10y

Step 2: Identify requirements
- Production: 3x + 2y ≥ 30
- Quality: 2x + 5y ≥ 40

Step 3: Add surplus variables
s₁ = (3x + 2y) - 30 → excess production
s₂ = (2x + 5y) - 40 → excess quality units

Step 4: Standard form
Maximize Z' = -8x - 10y + 0s₁ + 0s₂
Subject to:
3x + 2y - s₁ = 30
2x + 5y - s₂ = 40
x, y, s₁, s₂ ≥ 0

Step 5: Business interpretation
- s₁: Units produced above minimum
- s₂: Quality units above minimum
- Minimization → we want s₁, s₂ as small as possible`}],M=[{id:1,title:"Add Surplus Variables",problem:`Convert to standard form using surplus variables:
Minimize Z = 3x + 5y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x ≥ 0, y ≥ 0`,hint:"Convert minimization to maximization and subtract surplus variables.",solution:`Maximize Z' = -3x - 5y
Subject to:
x + 2y - s₁ = 10
3x + y - s₂ = 12
x, y, s₁, s₂ ≥ 0`},{id:2,title:"Surplus Variables with Three Constraints",problem:`Convert to standard form:
Minimize Z = 2x + 4y
Subject to:
x + 3y ≥ 8
2x + y ≥ 6
x + 2y ≥ 5
x ≥ 0, y ≥ 0`,hint:"Convert to maximization and subtract three surplus variables.",solution:`Maximize Z' = -2x - 4y
Subject to:
x + 3y - s₁ = 8
2x + y - s₂ = 6
x + 2y - s₃ = 5
x, y, s₁, s₂, s₃ ≥ 0`},{id:3,title:"Mixed Constraints with Surplus",problem:`Convert to standard form:
Maximize Z = 6x + 8y
Subject to:
2x + 3y ≤ 24
x + 4y ≥ 16
3x + y ≥ 12
x ≥ 0, y ≥ 0`,hint:"Use slack for ≤ and surplus for ≥ constraints.",solution:`Maximize Z = 6x + 8y + 0s₁ + 0s₂ + 0s₃
Subject to:
2x + 3y + s₁ = 24
x + 4y - s₂ = 16
3x + y - s₃ = 12
x, y, s₁, s₂, s₃ ≥ 0`}],A=a=>{j(s=>({...s,[a]:!s[a]}))},z=()=>{const[a,s]=t.useState(2),[n,E]=t.useState(3),[l,q]=t.useState(12),[r,T]=t.useState(3),[m,d]=t.useState(2),[p,h]=t.useState(18),H=(o,C)=>{const F=a*o+n*C-l,O=r*o+m*C-p;return{s1:F,s2:O}},[y,Z]=t.useState(4),[v,R]=t.useState(3),u=H(y,v);return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Surplus Variable Calculator"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 1: ",a,"x + ",n,"y ≥ ",l]}),e.jsx("input",{type:"range",min:"1",max:"10",value:a,onChange:o=>s(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["Constraint 2: ",r,"x + ",m,"y ≥ ",p]}),e.jsx("input",{type:"range",min:"1",max:"10",value:r,onChange:o=>T(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["x value: ",y]}),e.jsx("input",{type:"range",min:"0",max:"10",value:y,onChange:o=>Z(Number(o.target.value)),className:"w-full"})]}),e.jsxs("div",{children:[e.jsxs("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:["y value: ",v]}),e.jsx("input",{type:"range",min:"0",max:"10",value:v,onChange:o=>R(Number(o.target.value)),className:"w-full"})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Surplus Variables:"})}),e.jsxs("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:["s₁ = (",a,"×",y," + ",n,"×",v,") - ",l," = ",u.s1.toFixed(1)]}),e.jsxs("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:["s₂ = (",r,"×",y," + ",m,"×",v,") - ",p," = ",u.s2.toFixed(1)]})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Standard Form"}),e.jsxs("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:["Maximize Z\\' = -c₁x - c₂y + 0s₁ + 0s₂ Subject to:",a,"x + ",n,"y - s₁ = ",l,r,"x + ",m,"y - s₂ = ",p,"x, y, s₁, s₂ ≥ 0"]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Interpretation:"})}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["s₁ = ",u.s1.toFixed(1)," → ",u.s1>=0?"Excess over requirement":"Infeasible (negative surplus)"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["s₂ = ",u.s2.toFixed(1)," → ",u.s2>=0?"Excess over requirement":"Infeasible (negative surplus)"]})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Surplus Variables"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn about surplus variables, their purpose in converting ≥ constraints to equalities, and their role in the Simplex Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(a=>e.jsx("button",{onClick:()=>f(a.id),className:b("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-orange-600 text-white shadow-lg shadow-orange-200 dark:shadow-orange-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Surplus Variables?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:`Surplus variables are non-negative variables subtracted from ≥ constraints to convert them into equalities. They represent the excess amount over the minimum requirement. Unlike slack variables (which are added), surplus variables are subtracted to account for the "extra" beyond what's required.`}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Convert ≥ to ="}),e.jsx("li",{children:"Represent excess over requirements"}),e.jsx("li",{children:"Non-negative by definition"}),e.jsx("li",{children:"Zero coefficient in objective"}),e.jsx("li",{children:"Used in minimization problems"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why They Matter"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Enable standard form for ≥ constraints"}),e.jsx("li",{children:"Create initial feasible solution"}),e.jsx("li",{children:"Identify excess over requirements"}),e.jsx("li",{children:"Essential for Big-M Method"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How Surplus Variables Work"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Identify ≥ constraints"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x + y ≥ 6"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Subtract surplus variable"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x + y - s₁ = 6"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Interpret as excess"}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"s₁ = (x + y) - 6"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Slack vs Surplus Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Slack Variables"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Used for ≤ constraints"}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Added"})," to convert to equality"]}),e.jsx("li",{children:"s = RHS - LHS"}),e.jsxs("li",{children:["Represents ",e.jsx("span",{className:"font-bold",children:"unused"})," resources"]}),e.jsx("li",{children:"Common in maximization"})]}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"2x + y ≤ 10 → 2x + y + s = 10"})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 border-l-4 border-orange-500",children:[e.jsx("h4",{className:"font-semibold text-orange-700 dark:text-orange-400 mb-2",children:"Surplus Variables"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Used for ≥ constraints"}),e.jsxs("li",{children:[e.jsx("span",{className:"font-bold",children:"Subtracted"})," to convert to equality"]}),e.jsx("li",{children:"s = LHS - RHS"}),e.jsxs("li",{children:["Represents ",e.jsx("span",{className:"font-bold",children:"excess"})," over requirements"]}),e.jsx("li",{children:"Common in minimization"})]}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x + y ≥ 6 → x + y - s = 6"})]})]})]}),e.jsx(z,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Surplus Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsxs("li",{children:["Surplus variables are ",e.jsx("span",{className:"font-bold",children:"subtracted"})," (not added)"]}),e.jsx("li",{children:"Always non-negative"}),e.jsx("li",{children:"Zero coefficient in objective"}),e.jsx("li",{children:"Require artificial variables for initial solution"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Adding instead of subtracting surplus"}),e.jsx("li",{children:"Forgetting non-negativity"}),e.jsx("li",{children:"Confusing slack and surplus"}),e.jsx("li",{children:"Not converting minimization to maximization"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"≥ constraints identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Surplus variables subtracted correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Surplus variables ≥ 0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Zero objective coefficients"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Minimization converted to maximization"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Interpretation of surplus understood"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(a=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Original Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"With Surplus Variables"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>A(a.id),className:"px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all duration-300",children:g[a.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),g[a.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.detailedSolution})]})]},`example-${a.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:M.map(a=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>k(c===a.id?null:a.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:c===a.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>N(x===a.id?null:a.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:x===a.id?"Hide Hint":"Show Hint"})]}),x===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",a.hint]})}),c===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:a.solution})})]},a.id))})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800",children:[e.jsx("h4",{className:"font-semibold text-orange-700 dark:text-orange-400 mb-2",children:"💡 Tips for Working with Surplus Variables"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify ≥ constraints:"})," Each needs a surplus variable"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use different names:"})," s₁, s₂, s₃ for different constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Remember non-negativity:"})," All surplus variables ≥ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Zero objective coefficients:"})," Surplus variables don't affect Z"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Interpret as excess:"})," Helps understand the solution"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Require artificial variables:"})," For initial feasible solution"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(P,{title:"Surplus Variables FAQs",questions:Y})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{content:X,title:"Surplus Variables",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(W,{note:"Surplus variables are the mirror image of slack variables. I tell my students that if slack variables are about 'how much is left over' (unused resources), surplus variables are about 'how much extra' (excess over requirements). The key is remembering that slack is added (+) and surplus is subtracted (-). This distinction is crucial for the Simplex Method. I encourage students to think of surplus variables as measuring 'waste' or 'excess' that we'd like to minimize."})})]})})},le=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),J=[{question:"What is an artificial variable?",shortAnswer:"A temporary variable added to ≥ and = constraints to create an initial basic feasible solution.",explanation:"Artificial variables are not part of the original problem. They are used to get the Simplex Method started and must be driven to zero in the optimal solution.",hint:"Temporary variables for feasibility.",level:"basic",codeExample:"x + y ≥ 6 → x + y - s + a = 6, a ≥ 0"},{question:"Why are artificial variables needed?",shortAnswer:"To create an initial basic feasible solution for ≥ and = constraints.",explanation:"Surplus variables alone don't provide a feasible starting point. Artificial variables give us a basis to begin the Simplex Method.",hint:"Need feasible starting solution.",level:"intermediate",codeExample:"x + y - s = 6 → with x=0,y=0, s=-6 (infeasible)"},{question:"What is the Big-M Method?",shortAnswer:"A method that penalizes artificial variables with a large number M in the objective.",explanation:"M is a very large positive number. In minimization, we add M × artificial variable to the objective. This forces artificial variables to zero.",hint:"Penalty method with large M.",level:"advanced",codeExample:"Min Z = c₁x + c₂y + M a₁ + M a₂"},{question:"What is the Two-Phase Method?",shortAnswer:"A method that solves the problem in two phases: Phase 1 minimizes artificials, Phase 2 optimizes the original objective.",explanation:"Phase 1: Minimize sum of artificial variables. Phase 2: Use original objective with feasible solution from Phase 1.",hint:"Two-phase approach.",level:"advanced",codeExample:"Phase 1: Min W = a₁ + a₂, Phase 2: Min Z = c₁x + c₂y"},{question:"What happens if an artificial variable remains in the optimal solution?",shortAnswer:"The problem is infeasible.",explanation:"If any artificial variable has a positive value at the end, the original problem has no feasible solution.",hint:"Artificial > 0 → infeasible.",level:"advanced",codeExample:"a₁ = 5 at optimal → infeasible problem"},{question:"What constraints require artificial variables?",shortAnswer:"≥ constraints and = constraints.",explanation:"≤ constraints use slack variables and have a natural feasible solution. ≥ and = constraints need artificial variables to get started.",hint:"≥ and = constraints.",level:"intermediate",codeExample:"≥ constraints: add surplus + artificial, = constraints: add artificial"},{question:"What is the difference between artificial and surplus variables?",shortAnswer:"Artificial variables are temporary and penalized; surplus variables are part of the problem.",explanation:"Surplus variables represent excess over requirements. Artificial variables are only for computational purposes and must be driven to zero.",hint:"Temporary vs. permanent.",level:"intermediate",codeExample:"Surplus: s ≥ 0 (real), Artificial: a ≥ 0 (temporary)"},{question:"How do you penalize artificial variables in maximization?",shortAnswer:"Subtract M × artificial variable from the objective.",explanation:"In maximization, we use -M a to penalize artificial variables. M is a very large number.",hint:"Subtract M for maximization.",level:"advanced",codeExample:"Max Z = c₁x + c₂y - M a₁ - M a₂"},{question:"How do you penalize artificial variables in minimization?",shortAnswer:"Add M × artificial variable to the objective.",explanation:"In minimization, we use +M a to penalize artificial variables. M is a very large number.",hint:"Add M for minimization.",level:"advanced",codeExample:"Min Z = c₁x + c₂y + M a₁ + M a₂"},{question:"What is the role of M in the Big-M Method?",shortAnswer:"M is a very large penalty that forces artificial variables to zero.",explanation:"M must be larger than any other coefficient in the problem. It ensures artificial variables are driven to zero in the optimal solution.",hint:"Large penalty value.",level:"advanced",codeExample:"M = 1,000,000 (much larger than other coefficients)"},{question:"What is the Phase 1 objective in the Two-Phase Method?",shortAnswer:"Minimize the sum of all artificial variables.",explanation:"Phase 1 objective: Min W = a₁ + a₂ + ... + aₙ. The goal is to drive all artificial variables to zero.",hint:"Minimize sum of artificials.",level:"advanced",codeExample:"Min W = a₁ + a₂ + a₃"},{question:"What is the Phase 2 objective in the Two-Phase Method?",shortAnswer:"Use the original objective function.",explanation:"After Phase 1 gives a feasible solution, Phase 2 optimizes the original objective without artificial variables.",hint:"Original objective.",level:"advanced",codeExample:"Min Z = c₁x + c₂y"},{question:"Why can't we just use slack variables for all constraints?",shortAnswer:"Slack variables don't work for ≥ and = constraints.",explanation:"Slack variables are added to ≤ constraints. For ≥ and = constraints, we need different treatment (surplus and artificial variables).",hint:"Only for ≤ constraints.",level:"intermediate",codeExample:"Slack: for ≤ only, Surplus: for ≥, Artificial: for ≥ and ="},{question:"What is the difference between Big-M and Two-Phase methods?",shortAnswer:"Big-M uses a penalty in one phase; Two-Phase uses two phases without penalty.",explanation:"Big-M has numerical issues with large M. Two-Phase avoids this by separating feasibility (Phase 1) and optimality (Phase 2).",hint:"One phase vs. two phases.",level:"advanced",codeExample:"Big-M: one tableau, Two-Phase: two tableaus"},{question:"Can artificial variables be used for ≤ constraints?",shortAnswer:"No, they are only needed for ≥ and = constraints.",explanation:"≤ constraints already have a natural feasible solution with slack variables. Artificial variables are unnecessary.",hint:"Only for ≥ and =.",level:"intermediate",codeExample:"≤ constraints → slack only"},{question:"What does it mean if Phase 1 W > 0?",shortAnswer:"The original problem is infeasible.",explanation:"If the minimum sum of artificial variables is greater than zero, at least one artificial variable remains positive, meaning no feasible solution exists.",hint:"W > 0 → infeasible.",level:"advanced",codeExample:"W = 5 > 0 → infeasible problem"},{question:"What does it mean if Phase 1 W = 0?",shortAnswer:"A feasible solution exists for the original problem.",explanation:"When all artificial variables are zero, we have a feasible solution. Phase 2 can then find the optimal solution.",hint:"W = 0 → feasible.",level:"advanced",codeExample:"W = 0 → proceed to Phase 2"},{question:"Why do we need to penalize artificial variables?",shortAnswer:"To ensure they are driven to zero in the optimal solution.",explanation:"Without penalty, artificial variables could remain positive and give an invalid solution. The penalty forces them out of the basis.",hint:"Force to zero.",level:"intermediate",codeExample:"Penalty drives artificials to zero"}],ee=`TOPIC 4: ARTIFICIAL VARIABLES\r
=============================\r
\r
INTRODUCTION\r
------------\r
Artificial variables are temporary variables added to ≥ and = \r
constraints to create an initial basic feasible solution for the \r
Simplex Method. They are not part of the original problem and \r
must be driven to zero.\r
\r
WHAT ARE ARTIFICIAL VARIABLES?\r
-----------------------------\r
Artificial variables are used when:\r
1. ≥ constraints (subtract surplus, add artificial)\r
2. = constraints (add artificial directly)\r
\r
They provide a feasible starting point for the Simplex Method.\r
\r
WHEN TO USE ARTIFICIAL VARIABLES\r
--------------------------------\r
1. ≥ Constraints:\r
   a₁x₁ + a₂x₂ ≥ b\r
   → a₁x₁ + a₂x₂ - s + a = b\r
   where s ≥ 0 (surplus), a ≥ 0 (artificial)\r
\r
2. = Constraints:\r
   a₁x₁ + a₂x₂ = b\r
   → a₁x₁ + a₂x₂ + a = b\r
   where a ≥ 0 (artificial)\r
\r
3. ≤ Constraints:\r
   a₁x₁ + a₂x₂ ≤ b\r
   → a₁x₁ + a₂x₂ + s = b\r
   where s ≥ 0 (slack only)\r
\r
BIG-M METHOD\r
------------\r
Penalize artificial variables with a large number M:\r
\r
Minimization: Add M × a\r
Maximization: Subtract M × a\r
\r
M must be larger than any other coefficient.\r
\r
TWO-PHASE METHOD\r
----------------\r
Phase 1: Minimize sum of artificial variables\r
Min W = a₁ + a₂ + ... + aₙ\r
Goal: Drive all artificials to zero\r
\r
Phase 2: Optimize original objective\r
Use feasible solution from Phase 1\r
Min Z = c₁x + c₂y\r
\r
EXAMPLE\r
-------\r
Minimize Z = 4x + 3y\r
Subject to:\r
x + y ≥ 6\r
2x + y ≥ 8\r
x, y ≥ 0\r
\r
With Artificial Variables:\r
Minimize Z = 4x + 3y + M a₁ + M a₂\r
Subject to:\r
x + y - s₁ + a₁ = 6\r
2x + y - s₂ + a₂ = 8\r
x, y, s₁, s₂, a₁, a₂ ≥ 0\r
\r
KEY CONCEPTS\r
------------\r
• Artificial variables are temporary\r
• Must be driven to zero\r
• Penalized in objective\r
• Indicate feasibility\r
• Used in Big-M and Two-Phase\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting artificial variables\r
2. Not penalizing in objective\r
3. Using too small M\r
4. Not checking if artificials remain\r
\r
BEST PRACTICES\r
--------------\r
1. Use M much larger than other coefficients\r
2. Check artificial variables at optimal\r
3. If artificial > 0 → infeasible\r
4. Consider Two-Phase for numerical stability\r
\r
TEACHER'S NOTE\r
--------------\r
Artificial variables are like 'training wheels' for the Simplex \r
Method. They're temporary helpers that get us started. Remember: \r
artificial variables are NOT part of the original problem - they \r
must be driven to zero."`,ae=()=>{const[i,f]=t.useState("concept"),[g,j]=t.useState({}),[c,k]=t.useState(null),[x,N]=t.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Artificial Variable for ≥ Constraint",problem:`Convert to standard form using artificial variables:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x ≥ 0, y ≥ 0`,solution:`Minimize Z = 4x + 3y + M a₁ + M a₂
Subject to:
x + y - s₁ + a₁ = 6
2x + y - s₂ + a₂ = 8
x, y, s₁, s₂, a₁, a₂ ≥ 0`,detailedSolution:`Step 1: Convert minimization to maximization
Min Z = 4x + 3y → Max Z' = -4x - 3y

Step 2: Identify ≥ constraints
x + y ≥ 6
2x + y ≥ 8

Step 3: Add surplus variables (subtract)
x + y - s₁ = 6
2x + y - s₂ = 8

Step 4: Add artificial variables (add)
x + y - s₁ + a₁ = 6
2x + y - s₂ + a₂ = 8

Step 5: Objective with Big-M penalty
Max Z' = -4x - 3y + 0s₁ + 0s₂ - M a₁ - M a₂
(or Min Z = 4x + 3y + M a₁ + M a₂)

Step 6: Interpret artificial variables
a₁ and a₂ are temporary variables that must be driven to zero`},{id:2,title:"Example 2: Artificial Variable for Equality Constraint",problem:`Convert to standard form using artificial variables:
Minimize Z = 5x + 7y
Subject to:
3x + 2y = 18
2x + 4y ≥ 16
x ≥ 0, y ≥ 0`,solution:`Minimize Z = 5x + 7y + M a₁ + M a₂
Subject to:
3x + 2y + a₁ = 18
2x + 4y - s₁ + a₂ = 16
x, y, s₁, a₁, a₂ ≥ 0`,detailedSolution:`Step 1: Identify constraint types
- 3x + 2y = 18 → equality constraint
- 2x + 4y ≥ 16 → ≥ constraint

Step 2: Handle equality constraint
3x + 2y = 18 → add artificial variable a₁
3x + 2y + a₁ = 18

Step 3: Handle ≥ constraint
2x + 4y ≥ 16 → subtract surplus, add artificial
2x + 4y - s₁ + a₂ = 16

Step 4: Objective with Big-M penalty
Minimize Z = 5x + 7y + 0s₁ + M a₁ + M a₂

Step 5: Interpret
a₁ and a₂ are artificial variables that must be driven to zero`},{id:3,title:"Example 3: Two-Phase Method with Artificial Variables",problem:`Convert to standard form for Two-Phase Method:
Minimize Z = 3x + 4y
Subject to:
2x + y ≥ 10
x + 3y ≥ 12
x ≥ 0, y ≥ 0`,solution:`Phase 1: Minimize W = a₁ + a₂
Subject to:
2x + y - s₁ + a₁ = 10
x + 3y - s₂ + a₂ = 12
x, y, s₁, s₂, a₁, a₂ ≥ 0

Phase 2: Use feasible solution from Phase 1`,detailedSolution:`Step 1: Phase 1 objective
Minimize sum of artificial variables
Minimize W = a₁ + a₂

Step 2: Phase 1 constraints
2x + y - s₁ + a₁ = 10
x + 3y - s₂ + a₂ = 12

Step 3: Solve Phase 1
Drive a₁ and a₂ to zero

Step 4: Phase 2 objective
Use original objective without artificial variables
Minimize Z = 3x + 4y

Step 5: Phase 2 constraints
Use constraints without artificial variables
2x + y - s₁ = 10
x + 3y - s₂ = 12`},{id:4,title:"Example 4: Real-World Artificial Variables",problem:`A company must meet minimum production targets:
Minimize Z = 8x + 10y
Subject to:
3x + 2y ≥ 30 (Production)
2x + 5y = 40 (Quality target)
x ≥ 0, y ≥ 0

Convert to standard form using artificial variables.`,solution:`Minimize Z = 8x + 10y + M a₁ + M a₂
Subject to:
3x + 2y - s₁ + a₁ = 30
2x + 5y + a₂ = 40
x, y, s₁, a₁, a₂ ≥ 0`,detailedSolution:`Step 1: Identify constraint types
- 3x + 2y ≥ 30 → ≥ constraint
- 2x + 5y = 40 → equality constraint

Step 2: Handle ≥ constraint
3x + 2y ≥ 30 → subtract surplus, add artificial
3x + 2y - s₁ + a₁ = 30

Step 3: Handle equality constraint
2x + 5y = 40 → add artificial variable a₂
2x + 5y + a₂ = 40

Step 4: Objective with Big-M penalty
Minimize Z = 8x + 10y + 0s₁ + M a₁ + M a₂

Step 5: Business interpretation
a₁: artificial for production requirement
a₂: artificial for quality target
Both must be driven to zero for feasible solution`}],M=[{id:1,title:"Add Artificial Variables",problem:`Convert to standard form using artificial variables:
Minimize Z = 3x + 5y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x ≥ 0, y ≥ 0`,hint:"Add surplus and artificial variables for each ≥ constraint.",solution:`Minimize Z = 3x + 5y + M a₁ + M a₂
Subject to:
x + 2y - s₁ + a₁ = 10
3x + y - s₂ + a₂ = 12
x, y, s₁, s₂, a₁, a₂ ≥ 0`},{id:2,title:"Artificial Variables for Equality",problem:`Convert to standard form using artificial variables:
Minimize Z = 4x + 6y
Subject to:
2x + 3y = 12
x + 4y ≥ 8
x ≥ 0, y ≥ 0`,hint:"Use artificial variables for equality and ≥ constraints.",solution:`Minimize Z = 4x + 6y + M a₁ + M a₂
Subject to:
2x + 3y + a₁ = 12
x + 4y - s₁ + a₂ = 8
x, y, s₁, a₁, a₂ ≥ 0`},{id:3,title:"Mixed Constraints with Artificials",problem:`Convert to standard form:
Maximize Z = 5x + 7y
Subject to:
3x + 2y ≤ 18
x + 4y ≥ 12
2x + 3y = 15
x ≥ 0, y ≥ 0`,hint:"Use slack for ≤, surplus+artificial for ≥, artificial for =.",solution:`Maximize Z = 5x + 7y + 0s₁ + 0s₂ - M a₁ - M a₂
Subject to:
3x + 2y + s₁ = 18
x + 4y - s₂ + a₁ = 12
2x + 3y + a₂ = 15
x, y, s₁, s₂, a₁, a₂ ≥ 0`}],A=a=>{j(s=>({...s,[a]:!s[a]}))},z=()=>{const[a,s]=t.useState("ge"),[n,E]=t.useState(2),[l,q]=t.useState(3),[r,T]=t.useState(12),m=()=>{let d="Minimize Z = c₁x + c₂y";return a==="ge"?(d+=`
Subject to:
${n}x + ${l}y - s₁ + a₁ = ${r}
`,d+="x, y, s₁, a₁ ≥ 0",d+=`

Artificial variable a₁ (penalty M)`):a==="eq"?(d+=`
Subject to:
${n}x + ${l}y + a₁ = ${r}
`,d+="x, y, a₁ ≥ 0",d+=`

Artificial variable a₁ (penalty M)`):(d+=`
Subject to:
${n}x + ${l}y + s₁ = ${r}
`,d+="x, y, s₁ ≥ 0",d+=`

No artificial variable needed (≤ constraint)`),d};return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Artificial Variable Visualizer"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsx("div",{children:e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Constraint Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>s("ge"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",a==="ge"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≥"}),e.jsx("button",{onClick:()=>s("eq"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",a==="eq"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"="}),e.jsx("button",{onClick:()=>s("le"),className:b("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",a==="le"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≤"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient a (x)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:n,onChange:d=>E(Number(d.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:n})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient b (y)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:l,onChange:d=>q(Number(d.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:l})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Constant c"}),e.jsx("input",{type:"range",min:"1",max:"20",value:r,onChange:d=>T(Number(d.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:r})]})]})}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Standard Form"}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:m()})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:e.jsx("span",{className:"font-semibold",children:"Why Artificial Variables?"})}),e.jsxs("ul",{className:"list-disc list-inside text-xs text-gray-600 dark:text-gray-400 mt-1",children:[a==="ge"&&e.jsxs(e.Fragment,{children:[e.jsx("li",{children:"≥ constraint requires surplus variable (-s)"}),e.jsx("li",{children:"Surplus variable creates infeasible initial solution"}),e.jsx("li",{children:"Artificial variable (a₁) provides feasible starting point"}),e.jsx("li",{children:"Penalty M drives a₁ to zero in optimal solution"})]}),a==="eq"&&e.jsxs(e.Fragment,{children:[e.jsx("li",{children:"Equality constraint has no slack/surplus"}),e.jsx("li",{children:"Need artificial variable for initial basis"}),e.jsx("li",{children:"Penalty M drives a₁ to zero"})]}),a==="le"&&e.jsxs(e.Fragment,{children:[e.jsx("li",{children:"≤ constraint uses slack variable (+s)"}),e.jsx("li",{children:"Slack variable provides feasible initial solution"}),e.jsx("li",{children:"No artificial variable needed"})]})]})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Artificial Variables"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn about artificial variables, their purpose in handling ≥ and = constraints, and their role in the Big-M Method and Two-Phase Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(a=>e.jsx("button",{onClick:()=>f(a.id),className:b("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-red-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Artificial Variables?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Artificial variables are temporary variables added to ≥ and = constraints to create an initial basic feasible solution for the Simplex Method. They are not part of the original problem and must be driven to zero in the optimal solution. Artificial variables are penalized in the objective function using a large number M (Big-M Method)."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Temporary variables for feasibility"}),e.jsx("li",{children:"Added to ≥ and = constraints"}),e.jsx("li",{children:"Penalized in objective (Big-M)"}),e.jsx("li",{children:"Must be driven to zero"}),e.jsx("li",{children:"Used in Big-M and Two-Phase methods"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why They Matter"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Enable Simplex for ≥ and = constraints"}),e.jsx("li",{children:"Create initial feasible solution"}),e.jsx("li",{children:"Foundation for Big-M Method"}),e.jsx("li",{children:"Essential for Two-Phase Method"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"When to Use Artificial Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"≥ Constraints"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Subtract surplus variable, add artificial variable."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["x + y ≥ 6",e.jsx("br",{}),"→ x + y - s + a = 6"]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"= Constraints"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Add artificial variable directly."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["2x + y = 10",e.jsx("br",{}),"→ 2x + y + a = 10"]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"≤ Constraints"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Add slack variable only."}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["3x + 2y ≤ 12",e.jsx("br",{}),"→ 3x + 2y + s = 12"]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Big-M Method vs Two-Phase Method"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Big-M Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"One phase only"}),e.jsx("li",{children:"Penalty M in objective"}),e.jsx("li",{children:"M is a very large number"}),e.jsx("li",{children:"Artificial variables penalized"}),e.jsx("li",{children:"Can cause numerical issues"})]}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"Min Z = c₁x + c₂y + M a₁ + M a₂"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Two-Phase Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Two phases"}),e.jsx("li",{children:"Phase 1: Minimize sum of artificials"}),e.jsx("li",{children:"Phase 2: Use original objective"}),e.jsx("li",{children:"No numerical issues with M"}),e.jsx("li",{children:"More robust computationally"})]}),e.jsxs("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:["Phase 1: Min W = a₁ + a₂",e.jsx("br",{}),"Phase 2: Min Z = c₁x + c₂y"]})]})]})]}),e.jsx(z,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Artificial Variables"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Artificial variables must be driven to zero"}),e.jsx("li",{children:"Use M much larger than any coefficient"}),e.jsx("li",{children:"In Two-Phase, Phase 1 W must reach 0"}),e.jsx("li",{children:"If artificial remains > 0 → infeasible"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting to add artificial variables"}),e.jsx("li",{children:"Not penalizing artificials in objective"}),e.jsx("li",{children:"Using too small M value"}),e.jsx("li",{children:"Not checking if artificials remain"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"≥ constraints identified for artificials"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"= constraints identified for artificials"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Artificial variables added correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Big-M penalty in objective"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Artificial variables ≥ 0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Plan to drive artificials to zero"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(a=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Original Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"With Artificial Variables"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>A(a.id),className:"px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300",children:g[a.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),g[a.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.detailedSolution})]})]},`example-${a.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:M.map(a=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:a.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:a.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>k(c===a.id?null:a.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:c===a.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>N(x===a.id?null:a.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:x===a.id?"Hide Hint":"Show Hint"})]}),x===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",a.hint]})}),c===a.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:a.solution})})]},a.id))})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-6 border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"💡 Tips for Working with Artificial Variables"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify constraint types:"})," ≥ and = need artificials"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use Big-M penalty:"})," Add M × artificial to objective"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Choose M large:"})," M must be bigger than any other coefficient"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Drive to zero:"})," Optimal solution must have artificials = 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check feasibility:"})," If artificial remains > 0 → infeasible"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(P,{title:"Artificial Variables FAQs",questions:J})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{content:ee,title:"Artificial Variables",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(W,{note:"Artificial variables are like 'training wheels' for the Simplex Method. I tell my students that they're temporary helpers that get us started when the problem doesn't have a natural feasible solution. The key is remembering that artificial variables are NOT part of the original problem - they must be driven to zero. If an artificial variable remains positive at the end, the problem is infeasible. This is an important diagnostic tool."})})]})})},oe=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{re as T,ie as a,ne as b,le as c,oe as d};
