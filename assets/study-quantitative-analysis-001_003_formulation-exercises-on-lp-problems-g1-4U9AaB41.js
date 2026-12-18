import{b as a,j as e,a9 as v}from"./vendor-react-core-ChRuzK86.js";import{F as T,P as C,T as q}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const L=[{question:"What is a redundant constraint?",shortAnswer:"A constraint that does not affect the feasible region or optimal solution.",explanation:"Redundant constraints are always satisfied when other constraints are met. They can be removed without changing the solution.",hint:"Constraint that doesn't matter.",level:"basic",codeExample:"x ≤ 8 is redundant if the feasible region already ensures x ≤ 8"},{question:"How do you identify a redundant constraint graphically?",shortAnswer:"If a constraint line never touches the feasible region boundary, it's redundant.",explanation:"On a graph, redundant constraints are lines that lie outside or beyond the feasible region. They don't form part of the region's boundary.",hint:"Line outside the feasible region.",level:"intermediate",codeExample:"Feasible region: x + y ≤ 10, Redundant: x + y ≤ 20"},{question:"What is an essential constraint?",shortAnswer:"A constraint that forms part of the feasible region boundary and affects the solution.",explanation:"Essential constraints are necessary to define the feasible region. Removing them changes the region and potentially the optimal solution.",hint:"Constraint that matters.",level:"basic",codeExample:"x + y ≤ 10 is essential if it defines part of the feasible region"},{question:"Can a constraint be redundant for one objective but essential for another?",shortAnswer:"Yes, redundancy depends on the objective function direction.",explanation:"A constraint might be redundant when maximizing one objective but become binding when minimizing another objective.",hint:"Depends on what you're optimizing.",level:"advanced",codeExample:"x ≤ 5 might be redundant for maximizing x but essential for minimizing x"},{question:"How do you algebraically verify redundancy?",shortAnswer:"Check if the constraint is implied by a linear combination of other constraints.",explanation:"If a constraint can be derived from other constraints using non-negative coefficients, it's redundant.",hint:"Constraint is implied by others.",level:"advanced",codeExample:"From x ≤ 5 and y ≤ 3, derive x + y ≤ 8, then x + y ≤ 8 is redundant"},{question:"What is the difference between redundant and non-binding?",shortAnswer:"Redundant never affects the region; non-binding doesn't affect the optimal solution but may affect the region.",explanation:"A non-binding constraint has slack at the optimal solution but still forms part of the feasible region elsewhere. A redundant constraint doesn't affect the region at all.",hint:"Non-binding ≠ redundant.",level:"intermediate",codeExample:"Non-binding: constraint with slack at optimum, Redundant: constraint that never binds"},{question:"How do you identify redundant constraints algebraically?",shortAnswer:"Check if the constraint is never binding at any corner point of the feasible region.",explanation:"Find all corner points of the feasible region. If none of them satisfy the constraint as an equality, the constraint is redundant.",hint:"Test all corner points.",level:"advanced",codeExample:"If no corner point lies on x = 8, then x ≤ 8 is redundant"},{question:"What happens if you remove a redundant constraint?",shortAnswer:"The feasible region and optimal solution remain unchanged.",explanation:"Since the constraint doesn't affect the region, removing it doesn't change the set of feasible solutions or the optimal solution.",hint:"No change to solution.",level:"intermediate",codeExample:"Remove x ≤ 8, optimal solution remains the same"},{question:"Why is it important to identify redundant constraints?",shortAnswer:"It simplifies the problem and reduces computational effort.",explanation:"Removing redundant constraints makes the problem easier to solve and understand. It also reduces the complexity of the simplex method.",hint:"Simplify and reduce effort.",level:"intermediate",codeExample:"Fewer constraints = faster solution"},{question:"Can a redundant constraint become essential?",shortAnswer:"Yes, if other constraints are changed or removed.",explanation:"Redundancy depends on the full set of constraints. If other constraints are relaxed or removed, a previously redundant constraint may become essential.",hint:"Redundancy depends on other constraints.",level:"advanced",codeExample:"Remove other constraints → Redundant becomes essential"},{question:"What is a dominated constraint?",shortAnswer:"A constraint that is always less restrictive than another constraint.",explanation:"If constraint A is weaker than constraint B (A's feasible region contains B's region), A is dominated and redundant.",hint:"Weaker than another constraint.",level:"advanced",codeExample:"x ≤ 10 is dominated by x ≤ 5"},{question:"How do you identify dominated constraints?",shortAnswer:"Compare the restrictions imposed by different constraints.",explanation:"If one constraint is always looser than another for all feasible values, the looser constraint is dominated and redundant.",hint:"Compare constraint tightness.",level:"advanced",codeExample:"x ≤ 10 is looser than x ≤ 5 → x ≤ 10 is dominated"},{question:"What is the difference between redundant and inactive constraints?",shortAnswer:"Redundant never affects the region; inactive doesn't affect the current optimal solution.",explanation:"Inactive constraints may become binding for different objectives. Redundant constraints are never binding for any objective.",hint:"Inactive may become active, redundant never.",level:"intermediate",codeExample:"Inactive: constraint with slack at current optimum, Redundant: never binds"},{question:"How do you prove a constraint is redundant using corner points?",shortAnswer:"Show that the constraint is not binding at any corner point of the feasible region.",explanation:"If the constraint is not satisfied as an equality at any corner point, it's redundant. All corner points are strictly inside the constraint.",hint:"Check all corner points.",level:"advanced",codeExample:"If all corner points have x < 8, then x ≤ 8 is redundant"},{question:"What is the role of redundant constraints in real-world problems?",shortAnswer:"They may represent safety margins, legal requirements, or historical constraints.",explanation:"Even if mathematically redundant, constraints may have practical importance for safety, compliance, or organizational reasons.",hint:"Practical importance beyond math.",level:"intermediate",codeExample:"Safety buffer constraints may be redundant but important"}],z=`TOPIC 5: IDENTIFYING REDUNDANT AND ESSENTIAL CONSTRAINTS\r
========================================================\r
\r
INTRODUCTION\r
------------\r
In LP problems, some constraints may not affect the feasible region \r
or optimal solution. These are called redundant constraints. \r
Identifying them helps simplify problems and focus on what really \r
matters.\r
\r
DEFINITIONS\r
-----------\r
Redundant Constraint:\r
- Does not affect the feasible region\r
- Can be removed without changing the solution\r
- Never forms part of the region boundary\r
\r
Essential Constraint:\r
- Forms part of the feasible region boundary\r
- Cannot be removed without changing the solution\r
- Necessary to define the feasible region\r
\r
HOW TO IDENTIFY REDUNDANCY\r
--------------------------\r
Graphical Method:\r
1. Plot all constraints\r
2. Identify the feasible region\r
3. Check which constraints form the boundary\r
4. Constraints not touching the region are redundant\r
\r
Algebraic Method:\r
1. Find all corner points\r
2. Check if constraint is binding at any corner\r
3. If never binding at any corner → redundant\r
\r
CHARACTERISTICS\r
---------------\r
Essential Constraints:\r
- Form part of feasible region boundary\r
- Have zero slack at some corner point\r
- Affect the optimal solution\r
\r
Redundant Constraints:\r
- Never form part of feasible region boundary\r
- Always have positive slack\r
- Don't affect the optimal solution\r
\r
TYPES OF REDUNDANCY\r
-------------------\r
1. Completely Redundant:\r
   - Always satisfied regardless of other constraints\r
   - Example: x ≤ 100 when region is x ≤ 50\r
\r
2. Implicitly Redundant:\r
   - Implied by combination of other constraints\r
   - Example: x + y ≤ 10 implied by x ≤ 5 and y ≤ 5\r
\r
3. Dominated Constraints:\r
   - Always looser than another constraint\r
   - Example: x ≤ 10 dominated by x ≤ 5\r
\r
WHY IDENTIFY REDUNDANT CONSTRAINTS?\r
-----------------------------------\r
1. Simplify the problem\r
2. Reduce computational effort\r
3. Better understanding\r
4. Focus on important constraints\r
5. Cleaner formulation\r
\r
COMMON MISTAKES\r
---------------\r
1. Removing constraints without verification\r
2. Confusing non-binding with redundant\r
3. Not checking all corner points\r
4. Assuming redundancy without proof\r
\r
BEST PRACTICES\r
--------------\r
1. Graph all constraints first\r
2. Test corner points systematically\r
3. Verify by removing and checking\r
4. Document reasoning\r
5. Consider practical importance\r
\r
TEACHER'S NOTE\r
--------------\r
Identifying redundant constraints is a valuable skill that \r
simplifies LP problems. The graphical method is the most intuitive \r
way, but algebraic verification is important too. Always verify by \r
removing the suspected redundant constraint and checking if the \r
solution changes."`,W=()=>{const[i,p]=a.useState("concept"),[l,x]=a.useState({}),[s,m]=a.useState(null),[d,j]=a.useState(null),w=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],k=[{id:1,title:"Example 1: Redundant Constraint",problem:`Maximize Z = 3x + 2y
Subject to:
x + y ≤ 10
2x + y ≤ 16
x ≤ 8
x, y ≥ 0

Which constraint is redundant?`,solution:"The constraint x ≤ 8 is redundant because the feasible region formed by the other constraints already ensures x ≤ 8.",detailedSolution:`Step 1: Graph the constraints
- Constraint 1: x + y ≤ 10
- Constraint 2: 2x + y ≤ 16
- Constraint 3: x ≤ 8

Step 2: Find intersection points
- Intersection of Constraint 1 and 2: x + y = 10, 2x + y = 16 → x = 6, y = 4
- This point satisfies x ≤ 8

Step 3: Check if Constraint 3 ever binds
- At the optimal point (6,4), x = 6 ≤ 8
- Constraint 3 never limits the feasible region

Conclusion: x ≤ 8 is redundant. Removing it doesn't change the optimal solution.`},{id:2,title:"Example 2: Essential Constraints",problem:`Maximize Z = 4x + 5y
Subject to:
x + 2y ≤ 12
3x + y ≤ 15
x ≤ 4
x, y ≥ 0

Which constraints are essential?`,solution:"All three constraints are essential. Each forms part of the feasible region boundary.",detailedSolution:`Step 1: Graph the constraints
- Constraint 1: x + 2y ≤ 12
- Constraint 2: 3x + y ≤ 15
- Constraint 3: x ≤ 4

Step 2: Find corner points
- Intersection of 1 and 2: x + 2y = 12, 3x + y = 15 → x = 3.6, y = 4.2
- Intersection of 1 and 3: x + 2y = 12, x = 4 → y = 4
- Intersection of 2 and 3: 3x + y = 15, x = 4 → y = 3

Step 3: Check each constraint
- Each constraint forms part of the feasible region boundary
- Each constraint can be binding at some corner point

Conclusion: All constraints are essential. None can be removed.`},{id:3,title:"Example 3: Multiple Redundant Constraints",problem:`Maximize Z = 2x + 3y
Subject to:
x + y ≤ 10
2x + y ≤ 15
x + 2y ≤ 16
x ≤ 7
x, y ≥ 0

Identify all redundant constraints.`,solution:"The constraints x ≤ 7 and x + 2y ≤ 16 are redundant.",detailedSolution:`Step 1: Graph the constraints
- Constraint 1: x + y ≤ 10
- Constraint 2: 2x + y ≤ 15
- Constraint 3: x + 2y ≤ 16
- Constraint 4: x ≤ 7

Step 2: Find the feasible region
- The active constraints are 1 and 2
- Constraint 1 and 2 intersect at (5,5)

Step 3: Check redundant constraints
- x ≤ 7: At (5,5), x = 5 ≤ 7 (never binding)
- x + 2y ≤ 16: At (5,5), 5 + 2(5) = 15 ≤ 16 (never binding)

Conclusion: Both x ≤ 7 and x + 2y ≤ 16 are redundant.`},{id:4,title:"Example 4: Identifying by Comparison",problem:`Maximize Z = 5x + 4y
Subject to:
3x + 2y ≤ 18
2x + 4y ≤ 20
x + y ≤ 8
x, y ≥ 0

Determine which constraints are essential and which are redundant.`,solution:"The constraint x + y ≤ 8 is redundant. The other two are essential.",detailedSolution:`Step 1: Graph the constraints
- Constraint 1: 3x + 2y ≤ 18
- Constraint 2: 2x + 4y ≤ 20
- Constraint 3: x + y ≤ 8

Step 2: Find intersections
- Constraint 1 and 2: 3x + 2y = 18, 2x + 4y = 20 → x = 4, y = 3
- At this point: x + y = 7 ≤ 8

Step 3: Check each constraint
- Constraint 3 is never binding at the optimal corner points
- The feasible region is determined by Constraints 1 and 2

Conclusion: x + y ≤ 8 is redundant. Constraints 1 and 2 are essential.`}],y=[{id:1,title:"Find the Redundant Constraint",problem:`Maximize Z = 4x + 3y
Subject to:
2x + y ≤ 12
x + 3y ≤ 15
x ≤ 5
x, y ≥ 0

Identify the redundant constraint.`,hint:"Graph the constraints. Which constraint line never touches the feasible region?",solution:"x ≤ 5 is redundant because x is already bounded by the other constraints at the optimal corner points."},{id:2,title:"Essential or Redundant?",problem:`Maximize Z = 6x + 4y
Subject to:
3x + 2y ≤ 24
2x + 5y ≤ 30
x + y ≤ 10
x, y ≥ 0

Which constraints are essential?`,hint:"Graph all constraints and find the feasible region. Which constraints form the boundary?",solution:"Constraints 1 and 2 are essential. Constraint 3 (x + y ≤ 10) is redundant."},{id:3,title:"Multiple Redundancy",problem:`Maximize Z = 3x + 5y
Subject to:
x + y ≤ 12
2x + 3y ≤ 30
x ≤ 8
y ≤ 10
x, y ≥ 0

Identify all redundant constraints.`,hint:"Graph the constraints. Which constraints never bind at any corner point?",solution:"x ≤ 8 and y ≤ 10 are redundant because the feasible region is already bounded by x + y ≤ 12 and 2x + 3y ≤ 30."}],c=t=>{x(N=>({...N,[t]:!N[t]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Identifying Redundant and Essential Constraints"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to identify which constraints are essential to the feasible region and which are redundant and can be removed without affecting the optimal solution."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(t=>e.jsx("button",{onClick:()=>p(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-cyan-600 text-white shadow-lg shadow-cyan-200 dark:shadow-cyan-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Redundant Constraints?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A redundant constraint is a constraint that does not affect the feasible region or the optimal solution. Removing a redundant constraint leaves the feasible region unchanged and does not change the optimal solution."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Never forms part of feasible region boundary"}),e.jsx("li",{children:"Always has slack at optimal solution"}),e.jsx("li",{children:"Removing it doesn't change the solution"}),e.jsx("li",{children:"Often identified by graphing"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why Identify Redundancy?"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Simplify the problem"}),e.jsx("li",{children:"Reduce computational effort"}),e.jsx("li",{children:"Focus on important constraints"}),e.jsx("li",{children:"Better understanding of the problem"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Types of Constraints"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Essential"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Forms part of feasible region boundary. Cannot be removed."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x + y ≤ 10"})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Redundant"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Never affects feasible region. Can be removed."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x ≤ 8"})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500 transition-all duration-300 hover:shadow-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Conditionally Redundant"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Redundant for some objectives, essential for others."}),e.jsx("div",{className:"mt-2 text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded",children:"x + 2y ≤ 16"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Identify Redundant Constraints"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Graphical Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Plot all constraints on a graph"}),e.jsx("li",{children:"Identify the feasible region"}),e.jsx("li",{children:"Check which constraints form the boundary"}),e.jsx("li",{children:"Constraints not touching the region are redundant"})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Algebraic Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Check if constraint is implied by others"}),e.jsx("li",{children:"Test corner points in the constraint"}),e.jsx("li",{children:"If never binding at any corner, it's redundant"}),e.jsx("li",{children:"Use linear combinations to prove redundancy"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Identifying Redundancy"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Start by graphing all constraints"}),e.jsx("li",{children:"Look for constraints far from the region"}),e.jsx("li",{children:"Check if constraint is implied by others"}),e.jsx("li",{children:"Remove and test if solution changes"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Removing constraints without verification"}),e.jsx("li",{children:"Assuming a constraint is redundant"}),e.jsx("li",{children:"Missing conditionally redundant constraints"}),e.jsx("li",{children:"Not checking all corner points"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints graphed"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Feasible region identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Boundary constraints identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Corner points tested"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Redundant constraints removed and verified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Solution unchanged after removal"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:k.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>c(t.id),className:"px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-all duration-300",children:l[t.id]?"Hide Analysis":"Show Analysis"})}),l[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Analysis"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:y.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-2",children:t.problem}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:t.hint}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>m(s===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:s===t.id?"Hide Answer":"Check Answer"}),e.jsx("button",{onClick:()=>j(d===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:d===t.id?"Hide Hint":"Show Hint"})]}),d===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),s===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-6 border border-cyan-200 dark:border-cyan-800",children:[e.jsx("h4",{className:"font-semibold text-cyan-700 dark:text-cyan-400 mb-2",children:"💡 Tips for Identifying Redundancy"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Graph first:"})," Visual inspection is the easiest way to spot redundancy"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Test corner points:"})," If a constraint never binds at any corner, it's redundant"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check implication:"})," See if the constraint is implied by others"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify by removal:"})," Remove the constraint and check if the solution changes"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Consider objectives:"})," A constraint may be redundant for one objective but essential for another"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(T,{title:"Redundant and Essential Constraints FAQs",questions:L})}),e.jsx("div",{className:"mt-8",children:e.jsx(C,{content:z,title:"Identifying Redundant and Essential Constraints",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic5_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(q,{note:"Identifying redundant constraints is a valuable skill that simplifies LP problems. I tell my students to think of it like cleaning up a room - removing unnecessary items makes the space cleaner and easier to work with. The graphical method is the most intuitive way to spot redundancy, but algebraic verification is important too. I encourage students to always verify by removing the suspected redundant constraint and checking if the solution changes. This builds confidence and prevents mistakes."})})]})})},$=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})),D=[{question:"What types of LP formulation problems are covered in this topic?",shortAnswer:"Product Mix, Resource Allocation, Profit Maximization, Cost Minimization, and Mixed Constraints.",explanation:"The practice problems cover all major types of LP formulation problems with varying complexity.",hint:"Check the categories.",level:"basic",codeExample:"Product Mix, Resource Allocation, Profit Maximization, Cost Minimization"},{question:"How many practice problems are included?",shortAnswer:"10 practice problems covering different scenarios.",explanation:"The problems range from simple product mix to complex mixed constraints with percentages and ratios.",hint:"Count the problems.",level:"basic",codeExample:"10 problems across 5 categories"},{question:"What is the first step in formulating an LP problem?",shortAnswer:"Read the problem carefully and identify the decision variables.",explanation:"Before writing any equations, you need to understand what you're trying to decide.",hint:"What are you trying to decide?",level:"basic",codeExample:"Let x = number of chairs, y = number of tables"},{question:"How do you identify the objective function?",shortAnswer:"Look for words like maximize, minimize, profit, cost, revenue.",explanation:"The objective is what you're trying to optimize. Clue words help identify it.",hint:"Look for optimization words.",level:"basic",codeExample:"Maximize Z = 500x + 700y (Profit)"},{question:"What does 'at least' mean in LP constraints?",shortAnswer:"It means ≥ (greater than or equal to).",explanation:"'At least' indicates a minimum requirement.",hint:"At least = ≥",level:"basic",codeExample:"x + y ≥ 80 (Total production at least 80)"},{question:"What does 'at most' mean in LP constraints?",shortAnswer:"It means ≤ (less than or equal to).",explanation:"'At most' indicates an upper limit or maximum.",hint:"At most = ≤",level:"basic",codeExample:"2x + 3y ≤ 150 (Labor at most 150 hours)"},{question:"How do you handle percentage constraints?",shortAnswer:"Convert the percentage to a linear inequality and simplify.",explanation:"If A must be at least 40% of total, write x ≥ 0.4(x + y) then simplify.",hint:"Convert to linear form.",level:"advanced",codeExample:"x ≥ 0.4(x + y) → 3x ≥ 2y"},{question:"What is the importance of non-negativity constraints?",shortAnswer:"They ensure variables cannot be negative, reflecting real-world constraints.",explanation:"Quantities like production, servings, or allocation cannot be negative.",hint:"Can't be negative.",level:"basic",codeExample:"x ≥ 0, y ≥ 0"},{question:"How do you handle time conversion in LP formulation?",shortAnswer:"Convert all time units to the same unit (e.g., minutes to hours).",explanation:"If constraints are in different time units, convert them to a common unit.",hint:"Use consistent time units.",level:"intermediate",codeExample:"2 minutes = 2/60 hours = 1/30 hours"},{question:"What is the difference between profit maximization and cost minimization?",shortAnswer:"Profit maximization uses ≤ resource constraints; cost minimization uses ≥ requirement constraints.",explanation:"Profit maximization is about making the most profit with limited resources. Cost minimization is about meeting requirements at the lowest cost.",hint:"Max profit vs. min cost.",level:"intermediate",codeExample:"Max Z = 40x + 50y vs. Min Z = 25x + 35y"},{question:"How do you formulate a blending problem?",shortAnswer:"Minimize cost while meeting quality and quantity requirements.",explanation:"Blending problems involve mixing materials to meet specifications at minimum cost.",hint:"Mix to meet specs at min cost.",level:"intermediate",codeExample:"Min Z = 60x + 50y, subject to ingredient constraints"},{question:"What are mixed constraints?",shortAnswer:"Problems with both ≤ and ≥ constraints, plus possibly equality constraints.",explanation:"Mixed constraints combine resource limits (≤), requirements (≥), and exact conditions (=).",hint:"Combination of different constraint types.",level:"intermediate",codeExample:"≤, ≥, and = in the same problem"},{question:"How do you identify if a problem is maximization or minimization?",shortAnswer:"Look for clue words: maximize (profit, revenue) or minimize (cost, expenses).",explanation:"The objective type is usually stated in the problem using clear clue words.",hint:"Look for profit vs. cost.",level:"basic",codeExample:"Maximize profit vs. Minimize cost"},{question:"What is the role of availability constraints?",shortAnswer:"They limit how much of a resource can be used (≤ constraints).",explanation:"Availability constraints represent limited resources like labor, materials, or budget.",hint:"Limited resources = ≤",level:"basic",codeExample:"3x + 2y ≤ 120 (Labor available)"},{question:"How do you formulate a transportation problem?",shortAnswer:"Minimize shipping cost while meeting supply and demand constraints.",explanation:"Transportation problems involve shipping goods from sources to destinations at minimum cost.",hint:"Minimize shipping cost.",level:"intermediate",codeExample:"Min Z = 6x + 8y, subject to supply and demand"},{question:"Why is it important to check units in LP formulation?",shortAnswer:"Inconsistent units lead to incorrect constraints and solutions.",explanation:"All quantities in a constraint must be in the same units. Convert if necessary.",hint:"Units must match.",level:"intermediate",codeExample:"Convert minutes to hours, kg to g, etc."},{question:"What is the difference between 'less than' and 'at most'?",shortAnswer:"Less than (<) excludes equality; at most (≤) includes equality.",explanation:"In LP, we typically use ≤ for both unless equality is explicitly excluded.",hint:"≤ vs. <",level:"intermediate",codeExample:"At most 10: x ≤ 10, Less than 10: x < 10"},{question:"How do you formulate a production planning problem?",shortAnswer:"Maximize profit (or minimize cost) subject to resource constraints.",explanation:"Production planning problems determine how much of each product to produce.",hint:"Max profit with resources.",level:"basic",codeExample:"Max Z = 40x + 50y, subject to labor and material constraints"}],H=`TOPIC 6: PRACTICE PROBLEMS ON LP FORMULATION\r
============================================\r
\r
INTRODUCTION\r
------------\r
This topic provides comprehensive practice problems for LP formulation. \r
Mastering formulation is the most critical skill in applying LP to \r
real-world problems.\r
\r
PROBLEM CATEGORIES\r
------------------\r
1. Product Mix:\r
   - Choosing quantities of products\r
   - Resource constraints (≤)\r
   - Profit maximization\r
\r
2. Resource Allocation:\r
   - Distributing limited resources\r
   - Budget, time, personnel constraints\r
   - Maximizing value\r
\r
3. Profit Maximization:\r
   - Making the most profit\r
   - Resource constraints (≤)\r
   - Production planning\r
\r
4. Cost Minimization:\r
   - Meeting requirements at lowest cost\r
   - Requirement constraints (≥)\r
   - Diet, blending problems\r
\r
5. Mixed Constraints:\r
   - Both ≤ and ≥ constraints\r
   - Percentage and ratio constraints\r
   - Complex real-world problems\r
\r
KEY FORMULATION STEPS\r
---------------------\r
Step 1: Read Carefully\r
- Identify what you're deciding\r
- Identify what you're optimizing\r
- Identify all limitations\r
\r
Step 2: Define Variables\r
- Choose clear variable names\r
- Include units\r
- Example: Let x = number of chairs\r
\r
Step 3: Identify Objective\r
- Look for "maximize" or "minimize"\r
- Determine coefficients (profit/cost)\r
\r
Step 4: Identify Constraints\r
- Resource constraints (≤)\r
- Requirement constraints (≥)\r
- Special constraints (%, ratio)\r
\r
Step 5: Add Non-Negativity\r
- x ≥ 0, y ≥ 0\r
\r
Step 6: Verify\r
- Check each constraint\r
- Verify units are consistent\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting non-negativity constraints\r
2. Mixing up ≤ and ≥\r
3. Misidentifying the objective\r
4. Using wrong units\r
5. Missing constraints\r
\r
FORMULATION CHECKLIST\r
---------------------\r
□ Variables defined with units\r
□ Objective correctly identified (Max/Min)\r
□ All constraints listed\r
□ Constraint directions correct (≤ or ≥)\r
□ Non-negativity included\r
□ Units are consistent\r
□ Percentage constraints simplified\r
□ Problem makes practical sense\r
\r
TEACHER'S NOTE\r
--------------\r
Practice is essential for mastering LP formulation. I encourage \r
students to attempt each problem independently before checking \r
the solution. The key is not just getting the right answer, \r
but understanding why each constraint is formulated the way it is."`,B=()=>{const[i,p]=a.useState("problems"),[l,x]=a.useState(null),[s,m]=a.useState(null),[d,j]=a.useState("All"),w=[{id:"problems",label:"Practice Problems"},{id:"solutions",label:"Solutions"},{id:"tips",label:"Formulation Tips"}],k=["All","Product Mix","Resource Allocation","Profit Maximization","Cost Minimization","Mixed Constraints"],y=[{id:1,title:"Problem 1: Furniture Production",category:"Product Mix",problem:"A furniture company produces chairs and tables. Each chair requires 3 hours of carpentry and 1 hour of finishing. Each table requires 2 hours of carpentry and 2 hours of finishing. The company has 120 hours of carpentry and 80 hours of finishing available weekly. Profit per chair is ₹500 and per table is ₹700. Formulate the LP problem to maximize profit.",hint:"Let x = chairs, y = tables. Identify carpentry and finishing constraints.",solution:`Let x = number of chairs, y = number of tables
Maximize Z = 500x + 700y
Subject to:
3x + 2y ≤ 120 (Carpentry)
x + 2y ≤ 80 (Finishing)
x, y ≥ 0`},{id:2,title:"Problem 2: Diet Planning",category:"Cost Minimization",problem:"A dietitian wants to plan a meal with at least 20 units of protein and 15 units of carbohydrates. Food A costs ₹25 per serving and provides 5 units of protein and 3 units of carbohydrates. Food B costs ₹35 per serving and provides 4 units of protein and 5 units of carbohydrates. Formulate the LP problem to minimize cost.",hint:"Let x = servings of Food A, y = servings of Food B. What are the nutrient constraints?",solution:`Let x = Food A servings, y = Food B servings
Minimize Z = 25x + 35y
Subject to:
5x + 4y ≥ 20 (Protein)
3x + 5y ≥ 15 (Carbs)
x, y ≥ 0`},{id:3,title:"Problem 3: Budget Allocation",category:"Resource Allocation",problem:"A company has ₹200,000 to allocate between two departments. Department A generates 12 units of value per ₹1,000 and Department B generates 8 units per ₹1,000. At least ₹60,000 must go to Department A and at least ₹40,000 to Department B. Formulate the LP problem to maximize value.",hint:"Let x = allocation to A (₹000), y = allocation to B (₹000). What are the constraints?",solution:`Let x = allocation to A (₹000), y = allocation to B (₹000)
Maximize Z = 12x + 8y
Subject to:
x + y ≤ 200 (Budget)
x ≥ 60 (A minimum)
y ≥ 40 (B minimum)
x, y ≥ 0`},{id:4,title:"Problem 4: Production Planning",category:"Profit Maximization",problem:"A factory produces two products. Product A requires 2 hours of labor and 3 units of material. Product B requires 3 hours of labor and 2 units of material. Available: 150 labor hours and 120 material units. Profit: A = ₹40, B = ₹50. Formulate the LP problem.",hint:"Let x = Product A, y = Product B. What are the labor and material constraints?",solution:`Let x = Product A, y = Product B
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 150 (Labor)
3x + 2y ≤ 120 (Material)
x, y ≥ 0`},{id:5,title:"Problem 5: Blending Problem",category:"Cost Minimization",problem:"A chemical company needs to produce 100 kg of a mixture containing at least 30 kg of ingredient X. Material A costs ₹60/kg and contains 50% X. Material B costs ₹50/kg and contains 30% X. Available: 80 kg of A and 70 kg of B. Formulate the LP problem to minimize cost.",hint:"Let x = kg of Material A, y = kg of Material B. What are the ingredient and availability constraints?",solution:`Let x = Material A (kg), y = Material B (kg)
Minimize Z = 60x + 50y
Subject to:
0.5x + 0.3y ≥ 30 (Ingredient X)
x + y ≥ 100 (Total mixture)
x ≤ 80 (A availability)
y ≤ 70 (B availability)
x, y ≥ 0`},{id:6,title:"Problem 6: Mixed Constraints",category:"Mixed Constraints",problem:"A company produces two products. Total production must be at least 80 units. Product A must be at least 40% of total production. Product A uses 2 hours, Product B uses 3 hours. Available: 200 labor hours. Profit: A = ₹60, B = ₹80. Formulate the LP problem.",hint:"Let x = Product A, y = Product B. Total production: x + y ≥ 80. 40% constraint: x ≥ 0.4(x + y).",solution:`Let x = Product A, y = Product B
Maximize Z = 60x + 80y
Subject to:
2x + 3y ≤ 200 (Labor)
x + y ≥ 80 (Total production)
x ≥ 0.4(x + y) → 0.6x ≥ 0.4y → 3x ≥ 2y
x, y ≥ 0`},{id:7,title:"Problem 7: Transportation",category:"Resource Allocation",problem:"A company needs to ship 150 units of goods from two warehouses. Warehouse 1 has 100 units available and costs ₹6 per unit to ship. Warehouse 2 has 80 units available and costs ₹8 per unit to ship. Formulate the LP problem to minimize shipping cost.",hint:"Let x = units from Warehouse 1, y = units from Warehouse 2. Total demand: x + y = 150.",solution:`Let x = units from Warehouse 1, y = units from Warehouse 2
Minimize Z = 6x + 8y
Subject to:
x + y = 150 (Total demand)
x ≤ 100 (Warehouse 1 supply)
y ≤ 80 (Warehouse 2 supply)
x, y ≥ 0`},{id:8,title:"Problem 8: Advertising Mix",category:"Profit Maximization",problem:"A company advertises on TV and Radio. TV ads cost ₹40,000 each and reach 20,000 people. Radio ads cost ₹20,000 each and reach 10,000 people. Budget: ₹400,000. At least 3 TV ads and 5 Radio ads. Formulate the LP problem to maximize reach.",hint:"Let x = TV ads, y = Radio ads. Budget: 40x + 20y ≤ 400 (₹000).",solution:`Let x = TV ads, y = Radio ads
Maximize Z = 20x + 10y (Reach in 000)
Subject to:
40x + 20y ≤ 400 (Budget)
x ≥ 3 (TV minimum)
y ≥ 5 (Radio minimum)
x, y ≥ 0`},{id:9,title:"Problem 9: Staff Scheduling",category:"Resource Allocation",problem:"A call center has 240 hours available. Sales calls require 2 minutes each and generate ₹60 profit. Support calls require 3 minutes each and generate ₹40 profit. At least 3,000 Sales calls and 2,000 Support calls. Formulate the LP problem.",hint:"Convert minutes to hours. Let x = Sales calls, y = Support calls.",solution:`Let x = Sales calls, y = Support calls
Maximize Z = 60x + 40y
Subject to:
(2/60)x + (3/60)y ≤ 240 (Hours)
x ≥ 3000 (Sales minimum)
y ≥ 2000 (Support minimum)
x, y ≥ 0`},{id:10,title:"Problem 10: Investment Portfolio",category:"Resource Allocation",problem:"An investor has ₹300,000 to invest. Stock A returns 10% with risk 0.4. Stock B returns 6% with risk 0.2. Maximum risk allowed is 80. At least ₹50,000 in each stock. Formulate the LP problem to maximize return.",hint:"Let x = amount in A (₹000), y = amount in B (₹000). Risk constraint: 0.4x + 0.2y ≤ 80.",solution:`Let x = amount in A (₹000), y = amount in B (₹000)
Maximize Z = 0.10x + 0.06y
Subject to:
x + y ≤ 300 (Budget)
0.4x + 0.2y ≤ 80 (Risk)
x ≥ 50 (A minimum)
y ≥ 50 (B minimum)
x, y ≥ 0`}],c=y.filter(t=>d==="All"||t.category===d);return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Practice Problems on LP Formulation"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Apply your LP formulation skills with these practice problems covering various scenarios and constraint types."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:w.map(t=>e.jsx("button",{onClick:()=>p(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-emerald-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-6 justify-center",children:k.map(t=>e.jsx("button",{onClick:()=>j(t),className:v("px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",d===t?"bg-emerald-600 text-white":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:t},t))}),e.jsxs("div",{className:"space-y-8",children:[i==="problems"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:c.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]",children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 text-sm",children:t.title}),e.jsx("span",{className:"text-xs px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded",children:t.category})]}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400 line-clamp-3",children:t.problem}),e.jsxs("div",{className:"mt-3 flex flex-wrap gap-2",children:[e.jsx("button",{onClick:()=>{x(l===t.id?null:t.id),m(null)},className:"px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:l===t.id?"Hide Solution":"Show Solution"}),e.jsx("button",{onClick:()=>{m(s===t.id?null:t.id),x(null)},className:"px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:s===t.id?"Hide Hint":"Show Hint"})]}),s===t.id&&e.jsxs("div",{className:"mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded text-xs text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]}),l===t.id&&e.jsx("div",{className:"mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]},t.id))}),c.length===0&&e.jsx("div",{className:"text-center py-8 text-gray-600 dark:text-gray-400",children:"No problems found in this category."})]}),i==="solutions"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Complete Solutions"}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mb-6",children:'Click "Show Solution" on any problem above to see the complete LP formulation.'}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:y.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200",children:t.title}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400",children:t.category}),e.jsx("div",{className:"mt-2 text-xs text-emerald-600 dark:text-emerald-400",children:e.jsx("button",{onClick:()=>{p("problems"),x(t.id),m(null)},className:"hover:underline",children:"Click to view solution →"})})]},`sol-${t.id}`))})]})}),i==="tips"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"LP Formulation Tips & Strategies"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"📝 Step-by-Step Formulation"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Read carefully:"})," Understand what the problem is asking"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify variables:"})," What are you trying to decide?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify objective:"})," Are you maximizing or minimizing?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Find constraints:"})," What limits your decisions?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Write mathematically:"})," Convert to equations/inequalities"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Add non-negativity:"})," All variables ≥ 0"]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"🔑 Key Words to Identify"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-medium",children:"Objective:"}),e.jsxs("ul",{className:"list-disc list-inside ml-2",children:[e.jsx("li",{children:'Maximize → "profit", "revenue"'}),e.jsx("li",{children:'Minimize → "cost", "expense"'})]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium",children:"Constraints:"}),e.jsxs("ul",{className:"list-disc list-inside ml-2",children:[e.jsx("li",{children:'≤ → "at most", "available"'}),e.jsx("li",{children:'≥ → "at least", "minimum"'}),e.jsx("li",{children:'= → "exactly", "must be"'})]})]})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"⚠️ Common Mistakes to Avoid"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting non-negativity constraints"}),e.jsx("li",{children:"Mixing up ≤ and ≥ for constraints"}),e.jsx("li",{children:"Misidentifying the objective (max vs min)"}),e.jsx("li",{children:"Using wrong units (e.g., minutes vs hours)"}),e.jsx("li",{children:"Missing constraints from the problem statement"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"💡 Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always write variables with units"}),e.jsx("li",{children:"Check if constraints are linear"}),e.jsx("li",{children:'Verify the formulation by "translating" it back'}),e.jsx("li",{children:"Test with a simple solution to check feasibility"}),e.jsx("li",{children:"Document your reasoning for each constraint"})]})]}),e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 border-l-4 border-emerald-500",children:[e.jsx("h4",{className:"font-semibold text-emerald-700 dark:text-emerald-400 mb-2",children:"✅ Formulation Checklist"}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," Variables defined"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," Objective stated (Max/Min)"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," All constraints listed"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," Constraint directions correct"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," Non-negativity included"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-emerald-600",children:"✓"})," Units consistent"]})]})]})]})]})})]}),e.jsx("div",{className:"mt-12",children:e.jsx(T,{title:"LP Formulation Practice FAQs",questions:D})}),e.jsx("div",{className:"mt-8",children:e.jsx(C,{content:H,title:"Practice Problems on LP Formulation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic6_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(q,{note:"Practice is essential for mastering LP formulation. I tell my students that formulation is like learning a new language - the more you practice, the more fluent you become. These problems cover a wide range of scenarios, from simple product mix to complex mixed constraints. I encourage students to attempt each problem independently before checking the solution. The key is not just getting the right answer, but understanding why each constraint is formulated the way it is."})})]})})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),O=[{question:"What is a linear inequality?",shortAnswer:"A mathematical statement relating two linear expressions with an inequality symbol.",explanation:"Linear inequalities use <, >, ≤, or ≥ to show the relationship between two linear expressions. The solution is a region on a graph.",hint:"Inequality with linear expressions.",level:"basic",codeExample:"2x + y ≤ 6 is a linear inequality"},{question:"How do you graph a linear inequality?",shortAnswer:"Convert to equality, find intercepts, draw the line, test a point, and shade the region.",explanation:"Step 1: Replace inequality with =. Step 2: Find x and y intercepts. Step 3: Draw the line. Step 4: Test a point. Step 5: Shade the correct region.",hint:"Equality → intercepts → line → test → shade.",level:"basic",codeExample:"2x + y ≤ 6 → 2x + y = 6 → (3,0) and (0,6)"},{question:"What is the boundary line in a linear inequality?",shortAnswer:"The line formed by converting the inequality to an equality.",explanation:"The boundary line separates the graph into two regions. For ≤ or ≥, the line is solid. For < or >, the line is dashed.",hint:"Line from equality.",level:"intermediate",codeExample:"2x + y = 6 is the boundary line for 2x + y ≤ 6"},{question:"How do you determine which side to shade?",shortAnswer:"Test a point not on the line. If it satisfies the inequality, shade that side.",explanation:"Choose a test point (usually (0,0) if it's not on the line). If the point satisfies the inequality, shade the side containing the point. Otherwise, shade the other side.",hint:"Test a point, shade accordingly.",level:"intermediate",codeExample:"Test (0,0): 0 ≤ 6 ✓ → shade side with (0,0)"},{question:"What is the difference between solid and dashed lines?",shortAnswer:"Solid lines are for ≤ and ≥; dashed lines are for < and >.",explanation:"Solid lines include the boundary in the solution. Dashed lines exclude the boundary from the solution.",hint:"Solid = included, Dashed = excluded.",level:"basic",codeExample:"≤ or ≥ → solid line, < or > → dashed line"},{question:"What is a feasible region?",shortAnswer:"The overlapping shaded region that satisfies all inequalities in a system.",explanation:"When graphing multiple inequalities, the feasible region is where all shaded regions overlap. This represents all solutions to the system.",hint:"Overlap of all shaded regions.",level:"intermediate",codeExample:"Intersection of all shaded areas = feasible region"},{question:"How do you graph a system of inequalities?",shortAnswer:"Graph each inequality separately, then find the overlapping shaded region.",explanation:"Graph each inequality using the same method. The feasible region is where all shaded areas overlap.",hint:"Graph each, then overlap.",level:"intermediate",codeExample:"Graph 2x+y≤6 and x+2y≤8 → overlap is feasible region"},{question:"What is the test point method?",shortAnswer:"A method to determine which side of a boundary line to shade.",explanation:"Choose a point not on the line (often (0,0)). Substitute it into the inequality. If true, shade the side with that point. If false, shade the other side.",hint:"Test a point to decide shading.",level:"intermediate",codeExample:"Test (0,0): 0 ≤ 6 → true → shade side with (0,0)"},{question:"What does '≤' mean in graphing?",shortAnswer:"Less than or equal to - shade below the line with a solid line.",explanation:"The boundary is included (solid line) and the solution is on or below the line.",hint:"≤ = below, solid line.",level:"basic",codeExample:"2x + y ≤ 6 → solid line, shade below"},{question:"What does '≥' mean in graphing?",shortAnswer:"Greater than or equal to - shade above the line with a solid line.",explanation:"The boundary is included (solid line) and the solution is on or above the line.",hint:"≥ = above, solid line.",level:"basic",codeExample:"x + y ≥ 4 → solid line, shade above"},{question:"What does '<' mean in graphing?",shortAnswer:"Less than - shade below the line with a dashed line.",explanation:"The boundary is excluded (dashed line) and the solution is below the line.",hint:"< = below, dashed line.",level:"intermediate",codeExample:"2x + y < 6 → dashed line, shade below"},{question:"What does '>' mean in graphing?",shortAnswer:"Greater than - shade above the line with a dashed line.",explanation:"The boundary is excluded (dashed line) and the solution is above the line.",hint:"> = above, dashed line.",level:"intermediate",codeExample:"x + y > 4 → dashed line, shade above"},{question:"Why is (0,0) often used as a test point?",shortAnswer:"It's the easiest point to evaluate and is often not on the boundary line.",explanation:"Substituting (0,0) is simple because 0+0=0. If (0,0) is on the line, choose another point like (1,0) or (0,1).",hint:"Easiest point to test.",level:"basic",codeExample:"Test (0,0): 0 ≤ 6 → easy calculation"},{question:"What happens when (0,0) is on the boundary line?",shortAnswer:"Choose a different test point, such as (1,0) or (0,1).",explanation:"If (0,0) lies on the boundary line, it doesn't help determine which side to shade. Pick any other point not on the line.",hint:"Pick another point.",level:"intermediate",codeExample:"If line is x + y = 0, test (1,0) instead"},{question:"How do you find x-intercept for graphing?",shortAnswer:"Set y = 0 and solve for x.",explanation:"The x-intercept is where the line crosses the x-axis (y=0).",hint:"Set y = 0, solve for x.",level:"basic",codeExample:"2x + 0 = 6 → x = 3 → (3,0)"},{question:"How do you find y-intercept for graphing?",shortAnswer:"Set x = 0 and solve for y.",explanation:"The y-intercept is where the line crosses the y-axis (x=0).",hint:"Set x = 0, solve for y.",level:"basic",codeExample:"0 + y = 6 → y = 6 → (0,6)"},{question:"What is the slope of a line?",shortAnswer:"The slope indicates the steepness and direction of the line.",explanation:"Slope = (change in y)/(change in x). For a linear equation ax + by = c, the slope is -a/b.",hint:"Rise over run.",level:"intermediate",codeExample:"2x + y = 6 → slope = -2/1 = -2"},{question:"How do you graph a vertical line inequality?",shortAnswer:"Draw a vertical line at x = k and shade to the left or right.",explanation:"For x ≤ k, shade left of the line. For x ≥ k, shade right of the line.",hint:"Vertical line, shade left or right.",level:"intermediate",codeExample:"x ≤ 3 → vertical line at x=3, shade left"},{question:"How do you graph a horizontal line inequality?",shortAnswer:"Draw a horizontal line at y = k and shade above or below.",explanation:"For y ≤ k, shade below the line. For y ≥ k, shade above the line.",hint:"Horizontal line, shade above or below.",level:"intermediate",codeExample:"y ≥ 2 → horizontal line at y=2, shade above"},{question:"What is the importance of intercepts in graphing?",shortAnswer:"Intercepts give two points to accurately draw the boundary line.",explanation:"Using intercepts ensures the line is drawn correctly. Two points determine a straight line.",hint:"Two points define a line.",level:"basic",codeExample:"(3,0) and (0,6) define the line"}],G=`TOPIC 7: GRAPHICAL REPRESENTATION OF LINEAR INEQUALITIES\r
========================================================\r
\r
INTRODUCTION\r
------------\r
Graphing linear inequalities is the foundation of graphical LP. \r
Understanding how to graph inequalities and systems of inequalities \r
is essential for visualizing feasible regions and solving LP problems.\r
\r
WHAT IS A LINEAR INEQUALITY?\r
---------------------------\r
A linear inequality is a mathematical statement relating two linear \r
expressions using <, >, ≤, or ≥. The solution is a region on a graph.\r
\r
TYPES OF INEQUALITIES\r
--------------------\r
1. ≤ (Less than or equal to):\r
   - Solid line, shade below\r
\r
2. ≥ (Greater than or equal to):\r
   - Solid line, shade above\r
\r
3. < (Less than):\r
   - Dashed line, shade below\r
\r
4. > (Greater than):\r
   - Dashed line, shade above\r
\r
STEP-BY-STEP GRAPHING\r
---------------------\r
Step 1: Convert to equality\r
Replace the inequality symbol with =.\r
\r
Step 2: Find intercepts\r
- x-intercept: Set y = 0, solve for x\r
- y-intercept: Set x = 0, solve for y\r
\r
Step 3: Draw the line\r
- Solid line for ≤ or ≥\r
- Dashed line for < or >\r
\r
Step 4: Test a point\r
- Choose a point not on the line\r
- Usually (0,0) if possible\r
\r
Step 5: Shade the region\r
- If test point satisfies, shade that side\r
- If not, shade the other side\r
\r
EXAMPLE\r
-------\r
Graph: 2x + y ≤ 6\r
\r
Step 1: 2x + y = 6\r
Step 2: x-intercept: (3,0), y-intercept: (0,6)\r
Step 3: Solid line through (3,0) and (0,6)\r
Step 4: Test (0,0): 0 ≤ 6 ✓\r
Step 5: Shade side containing (0,0)\r
\r
SYSTEMS OF INEQUALITIES\r
-----------------------\r
To graph a system:\r
1. Graph each inequality separately\r
2. The feasible region is the overlap\r
3. Corner points are where boundaries intersect\r
\r
COMMON MISTAKES\r
---------------\r
1. Shading the wrong side\r
2. Using solid line for strict inequalities\r
3. Forgetting to test a point\r
4. Misidentifying intercepts\r
\r
BEST PRACTICES\r
--------------\r
1. Always test a point\r
2. Use intercepts for accuracy\r
3. Draw lines clearly\r
4. Label the shaded region\r
5. Check your work\r
\r
TEACHER'S NOTE\r
--------------\r
Graphing linear inequalities is the gateway to graphical LP. \r
I tell students that mastering this skill is like learning \r
to read a map - once you can read the map, you can navigate \r
anywhere."`,U=()=>{const[i,p]=a.useState("concept"),[l,x]=a.useState({}),[s,m]=a.useState("linear"),[d,j]=a.useState(2),[w,k]=a.useState(3),y=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],c=[{id:"linear",label:"2x + y ≤ 6",a:2,b:1,c:6,symbol:"≤"},{id:"linear2",label:"x - y ≥ 2",a:1,b:-1,c:2,symbol:"≥"},{id:"linear3",label:"x + 2y ≤ 8",a:1,b:2,c:8,symbol:"≤"}],t=[{id:1,title:"Example 1: Basic Linear Inequality",problem:`Graph the inequality: 2x + y ≤ 6

Step-by-step solution:`,solution:`Step 1: Convert to equality: 2x + y = 6
Step 2: Find intercepts: (3,0) and (0,6)
Step 3: Plot the line
Step 4: Test point (0,0): 2(0) + 0 ≤ 6 → 0 ≤ 6 ✓
Step 5: Shade the side containing (0,0)`,detailedSolution:`Step 1: Replace inequality with equality
2x + y = 6

Step 2: Find x-intercept (y = 0)
2x + 0 = 6 → x = 3 → (3,0)

Step 3: Find y-intercept (x = 0)
0 + y = 6 → y = 6 → (0,6)

Step 4: Draw the line through (3,0) and (0,6)

Step 5: Test a point not on the line
Test (0,0): 2(0) + 0 ≤ 6 → 0 ≤ 6 ✓

Step 6: Shade the side containing (0,0)

The shaded region represents all solutions to 2x + y ≤ 6.`},{id:2,title:"Example 2: Greater Than Inequality",problem:`Graph the inequality: x - y ≥ 2

Step-by-step solution:`,solution:`Step 1: Convert to equality: x - y = 2
Step 2: Find intercepts: (2,0) and (0,-2)
Step 3: Plot the line
Step 4: Test point (0,0): 0 - 0 ≥ 2 → 0 ≥ 2 ✗
Step 5: Shade the side NOT containing (0,0)`,detailedSolution:`Step 1: Replace inequality with equality
x - y = 2

Step 2: Find x-intercept (y = 0)
x - 0 = 2 → x = 2 → (2,0)

Step 3: Find y-intercept (x = 0)
0 - y = 2 → y = -2 → (0,-2)

Step 4: Draw the line through (2,0) and (0,-2)

Step 5: Test a point not on the line
Test (0,0): 0 - 0 ≥ 2 → 0 ≥ 2 ✗

Step 6: Shade the side NOT containing (0,0)

The shaded region represents all solutions to x - y ≥ 2.`},{id:3,title:"Example 3: Graphing a System of Inequalities",problem:`Graph the system of inequalities:
2x + y ≤ 6
x + 2y ≤ 8
x ≥ 0, y ≥ 0

Find the feasible region.`,solution:`Step 1: Graph each inequality
Step 2: Find the intersection of all shaded regions
Step 3: The feasible region is the overlapping area
Step 4: Identify corner points: (0,0), (3,0), (2,2), (0,4)`,detailedSolution:`Step 1: Graph 2x + y ≤ 6
Line through (3,0) and (0,6)
Shade below the line

Step 2: Graph x + 2y ≤ 8
Line through (8,0) and (0,4)
Shade below the line

Step 3: Apply x ≥ 0 and y ≥ 0
Restrict to first quadrant

Step 4: Find intersection points
Intersection of 2x + y = 6 and x + 2y = 8:
2x + y = 6 → y = 6 - 2x
x + 2(6 - 2x) = 8 → x + 12 - 4x = 8 → -3x = -4 → x = 4/3 → y = 6 - 8/3 = 10/3

Step 5: Identify corner points
(0,0), (3,0), (4/3, 10/3), (0,4)`}],N=[{id:1,title:"Graph the Inequality",problem:`Graph the inequality: 3x + 2y ≤ 12

Find:
(a) x-intercept
(b) y-intercept
(c) Shade the correct region`,hint:"Convert to equality first. Test a point to determine shading.",solution:"x-intercept: (4,0), y-intercept: (0,6). Test (0,0): 0 ≤ 12 ✓, shade below the line."},{id:2,title:"Graph the System",problem:`Graph the system of inequalities:
x + y ≤ 6
2x + y ≤ 8
x ≥ 0, y ≥ 0

Find the feasible region.`,hint:"Graph each inequality separately, then find the overlapping region.",solution:"Corner points: (0,0), (4,0), (2,4), (0,6). Feasible region is the quadrilateral with these corners."},{id:3,title:"Determine the Inequality",problem:"A line passes through (0,4) and (2,0). The shaded region is below the line. Write the inequality.",hint:"Find the equation of the line first, then determine the inequality direction.",solution:"Slope = (0-4)/(2-0) = -2. Equation: y = -2x + 4 → 2x + y = 4. Since shaded below: 2x + y ≤ 4."}],M=()=>{const n=c.find(r=>r.id===s)||c[0],{a:h,b:f,c:g,symbol:u}=n,I=g/h,E=g/f,S=h*1+f*1,P=u==="≤"?S<=g:S>=g;return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Inequality Grapher"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",children:"Select Inequality:"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:c.map(r=>e.jsx("button",{onClick:()=>m(r.id),className:v("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s===r.id?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),children:r.label},r.id))})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Inequality:"})," ",h,"x + ",f,"y ",u," ",g]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"x-intercept:"})," (",I.toFixed(1),", 0)"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"y-intercept:"})," (0, ",E.toFixed(1),")"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Test point (1,1):"})," ",h,"(1) + ",f,"(1) = ",S," ",u," ",g," → ",P?"✓ True":"✗ False"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Shading:"})," ",P?"Shade side containing (1,1)":"Shade side NOT containing (1,1)"]})]})]}),e.jsx("div",{className:"flex justify-center items-center",children:e.jsxs("svg",{viewBox:"0 0 400 400",className:"w-full max-w-sm h-auto",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"400",fill:"#f8f9fa",className:"dark:fill-gray-700"}),Array.from({length:10},(r,o)=>e.jsxs("g",{children:[e.jsx("line",{x1:40+o*36,y1:"40",x2:40+o*36,y2:"360",stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"}),e.jsx("line",{x1:"40",y1:40+o*36,x2:"360",y2:40+o*36,stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"})]},`grid-${o}`)),e.jsx("line",{x1:"40",y1:"360",x2:"360",y2:"360",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("line",{x1:"40",y1:"360",x2:"40",y2:"40",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("text",{x:"355",y:"380",textAnchor:"end",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"x"}),e.jsx("text",{x:"25",y:"45",textAnchor:"middle",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"y"}),e.jsx("text",{x:"40",y:"380",textAnchor:"start",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"0"}),Array.from({length:9},(r,o)=>{const b=o+1,A=40+b*36,F=360-b*36;return e.jsxs("g",{children:[e.jsx("text",{x:A,y:"375",textAnchor:"middle",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:b}),e.jsx("text",{x:"30",y:F+3,textAnchor:"end",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:b})]},`scale-${o}`)}),(()=>{const r=40+Math.min(I,9)*36,o=360,b=40,A=360-Math.min(E,9)*36;return e.jsx("line",{x1:Math.min(r,360),y1:Math.min(o,360),x2:Math.min(b,360),y2:Math.max(A,40),stroke:"#FF6B6B",strokeWidth:"3",strokeDasharray:u==="≤"?"":"8,4"})})(),u==="≤"&&e.jsx("polygon",{points:"40,360 40,360 360,360 360,40",fill:"rgba(78, 205, 196, 0.15)",stroke:"none"}),u==="≥"&&e.jsx("polygon",{points:"40,40 40,360 360,360 360,40",fill:"rgba(78, 205, 196, 0.15)",stroke:"none"}),e.jsxs("text",{x:"200",y:"25",textAnchor:"middle",fontSize:"12",fill:"#FF6B6B",className:"dark:fill-red-400",children:[h,"x + ",f,"y ",u," ",g]}),e.jsxs("g",{transform:"translate(270, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"50",rx:"5",fill:"white",stroke:"#ddd",strokeWidth:"1",className:"dark:fill-gray-700 dark:stroke-gray-600"}),e.jsx("line",{x1:"10",y1:"20",x2:"30",y2:"20",stroke:"#FF6B6B",strokeWidth:"3"}),e.jsx("text",{x:"35",y:"24",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"Constraint"}),e.jsx("rect",{x:"10",y:"35",width:"20",height:"10",fill:"rgba(78, 205, 196, 0.3)",stroke:"#4ECDC4",strokeWidth:"1"}),e.jsx("text",{x:"35",y:"44",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"Shaded"})]})]})})]})]})},R=n=>{x(h=>({...h,[n]:!h[n]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Graphical Representation of Linear Inequalities"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to graph linear inequalities and systems of inequalities to visualize feasible regions for linear programming problems."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:y.map(n=>e.jsx("button",{onClick:()=>p(n.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===n.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:n.label},n.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Linear Inequality?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A linear inequality is a mathematical statement that relates two linear expressions using inequality symbols: <, >, ≤, or ≥. The solution to a linear inequality is a region on a graph, not just a single point."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Boundary line (from equality)"}),e.jsx("li",{children:"Feasible region (shaded area)"}),e.jsx("li",{children:"Test point method for shading"}),e.jsx("li",{children:"Systems of inequalities"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Foundation for graphical LP"}),e.jsx("li",{children:"Visualizes feasible solutions"}),e.jsx("li",{children:"Identifies constraint boundaries"}),e.jsx("li",{children:"Essential for LP solving"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Graph Linear Inequalities"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step-by-Step Method"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Convert to equality:"})," Replace inequality with ="]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Find intercepts:"})," Set x=0 and y=0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Draw the line:"})," Connect intercepts"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Test a point:"})," Use (0,0) if possible"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Shade the region:"})," Based on test result"]})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Inequality Directions"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"≤ (less than or equal):"})," Shade below the line"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"≥ (greater than or equal):"})," Shade above the line"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"< (less than):"})," Dashed line, shade below"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"> (greater than):"})," Dashed line, shade above"]})]})]})]})]}),e.jsx(M,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Graphing Inequalities"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always test a point to verify shading"}),e.jsx("li",{children:"Use (0,0) when it's not on the line"}),e.jsx("li",{children:"Draw lines accurately with intercepts"}),e.jsx("li",{children:"Use dashed lines for strict inequalities"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Shading the wrong side"}),e.jsx("li",{children:"Using solid line for strict inequalities"}),e.jsx("li",{children:"Forgetting to test a point"}),e.jsx("li",{children:"Misidentifying intercepts"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Inequality converted to equality"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"x-intercept calculated correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"y-intercept calculated correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Line drawn accurately"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Test point used to check shading"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Correct region shaded"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:t.map(n=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:n.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:n.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution Overview"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:n.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>R(n.id),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:l[n.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),l[n.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:n.detailedSolution})]})]},`example-${n.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:N.map(n=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:n.title}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-2",children:n.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>setShowSolution(showSolution===n.id?null:n.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:showSolution===n.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>setShowHint(showHint===n.id?null:n.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:showHint===n.id?"Hide Hint":"Show Hint"})]}),showHint===n.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",n.hint]})}),showSolution===n.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:n.solution})})]},n.id))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Graphing Inequalities"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Always find intercepts first:"})," They give you two points to draw the line"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Test a point:"})," Use (0,0) when possible to determine shading"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check your work:"})," Pick a point in the shaded region to verify"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Practice regularly:"})," Graphing gets easier with practice"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(T,{title:"Graphical Representation of Linear Inequalities FAQs",questions:O})}),e.jsx("div",{className:"mt-8",children:e.jsx(C,{content:G,title:"Graphical Representation of Linear Inequalities",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic7_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(q,{note:"Graphing linear inequalities is the foundation of graphical LP. I tell my students that mastering this skill is like learning to read a map - once you can read the map, you can navigate anywhere. The key is understanding the relationship between the inequality symbol and the shading direction. I encourage students to always test a point, even when they're confident about the shading. This habit prevents errors and builds confidence."})})]})})},K=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));export{$ as T,Q as a,K as b};
