import{b as a,j as e,a9 as c}from"./vendor-react-core-ChRuzK86.js";import{F as v,P as M,T as j}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const T=[{question:"What is the Big-M Method?",shortAnswer:"A variant of the Simplex Method for problems with ≥ and = constraints using artificial variables.",explanation:"The Big-M Method adds artificial variables to ≥ and = constraints and penalizes them with a large M in the objective.",hint:"Handles ≥ and = constraints.",level:"basic",codeExample:"Min Z = c₁x + c₂y + M a₁ + M a₂"},{question:"Why is M used in the Big-M Method?",shortAnswer:"To penalize artificial variables and drive them to zero.",explanation:"M is a very large number that forces artificial variables out of the optimal solution unless the problem is infeasible.",hint:"Penalty for artificial variables.",level:"intermediate",codeExample:"M = 1000 (much larger than other coefficients)"},{question:"What types of constraints require artificial variables?",shortAnswer:"≥ constraints and = constraints.",explanation:"Artificial variables are needed when surplus variables alone cannot provide an initial basic feasible solution.",hint:"≥ and = constraints.",level:"basic",codeExample:"x + y ≥ 6 → x + y - s + a = 6, x + y = 6 → x + y + a = 6"},{question:"How do you penalize artificial variables in minimization?",shortAnswer:"Add M × artificial variable to the objective.",explanation:"In minimization, we add +M a to penalize artificial variables. M is a very large number.",hint:"Add M for minimization.",level:"intermediate",codeExample:"Min Z = 4x + 3y + M a₁ + M a₂"},{question:"How do you penalize artificial variables in maximization?",shortAnswer:"Subtract M × artificial variable from the objective.",explanation:"In maximization, we use -M a to penalize artificial variables. M is a very large number.",hint:"Subtract M for maximization.",level:"intermediate",codeExample:"Max Z = 4x + 3y - M a₁ - M a₂"},{question:"What happens if an artificial variable remains in the optimal solution?",shortAnswer:"The problem is infeasible.",explanation:"If any artificial variable has a positive value at optimality, the original problem has no feasible solution.",hint:"Artificial > 0 → infeasible.",level:"advanced",codeExample:"a₁ = 5 at optimal → infeasible"},{question:"How large should M be?",shortAnswer:"M must be larger than any other coefficient in the problem.",explanation:"M should be chosen so that it dominates all other coefficients, ensuring artificial variables are driven to zero.",hint:"Larger than any coefficient.",level:"advanced",codeExample:"M = 1,000,000 (much larger than other coefficients)"},{question:"What is the difference between Big-M and Two-Phase methods?",shortAnswer:"Big-M uses a penalty in one phase; Two-Phase uses two phases without penalty.",explanation:"Big-M has numerical issues with large M. Two-Phase avoids this by separating feasibility (Phase 1) and optimality (Phase 2).",hint:"One phase vs. two phases.",level:"advanced",codeExample:"Big-M: one tableau, Two-Phase: two tableaus"},{question:"Can Big-M Method handle ≤ constraints?",shortAnswer:"Yes, but they don't need artificial variables.",explanation:"≤ constraints use slack variables and don't require artificial variables. Big-M is only needed for ≥ and = constraints.",hint:"≤ constraints use slack only.",level:"intermediate",codeExample:"2x + y ≤ 10 → 2x + y + s = 10 (no artificial)"},{question:"What is the role of surplus variables in Big-M?",shortAnswer:"They are subtracted from ≥ constraints before adding artificial variables.",explanation:"For ≥ constraints: add surplus variable (-s) then add artificial variable (+a).",hint:"Subtract surplus, add artificial.",level:"intermediate",codeExample:"x + y ≥ 6 → x + y - s + a = 6"},{question:"What is the initial basic solution in Big-M?",shortAnswer:"Artificial variables are the initial basic variables.",explanation:"Artificial variables provide the initial basic feasible solution with values equal to the RHS.",hint:"Artificials are basic initially.",level:"advanced",codeExample:"a₁ = 6, a₂ = 8 (basic variables)"},{question:"When should you use Big-M Method?",shortAnswer:"When the LP problem has ≥ or = constraints.",explanation:"Big-M Method is used when the standard form cannot be obtained with only slack variables.",hint:"≥ or = constraints present.",level:"basic",codeExample:"Problems with ≥ or = constraints"},{question:"What is the disadvantage of Big-M Method?",shortAnswer:"Numerical issues with choosing M and possible rounding errors.",explanation:"If M is too small, artificials may remain. If M is too large, numerical instability can occur.",hint:"Numerical issues with M.",level:"advanced",codeExample:"M too small → wrong results, M too large → computational issues"},{question:"How does Big-M detect infeasibility?",shortAnswer:"If an artificial variable remains positive at the optimal solution.",explanation:"A positive artificial variable at optimality means the constraints are contradictory.",hint:"Artificial > 0 → infeasible.",level:"advanced",codeExample:"a₁ > 0 at optimal → infeasible"},{question:"What is the relationship between Big-M and Two-Phase?",shortAnswer:"Both handle ≥ and = constraints, but Two-Phase avoids numerical issues with M.",explanation:"Two-Phase Method is often preferred because it avoids the numerical problems associated with choosing M.",hint:"Two-Phase avoids M issues.",level:"advanced",codeExample:"Two-Phase: Phase 1 (feasibility), Phase 2 (optimality)"},{question:"Can Big-M Method solve any LP problem?",shortAnswer:"Yes, any LP problem can be solved using Big-M Method.",explanation:"Big-M Method can handle all constraint types (≤, ≥, =) and both maximization and minimization.",hint:"Handles all LP problems.",level:"basic",codeExample:"≤, ≥, = constraints all handled"},{question:"What is the purpose of artificial variables?",shortAnswer:"To create an initial basic feasible solution for the Simplex Method.",explanation:"Artificial variables provide a starting point when the problem doesn't have a natural basic feasible solution.",hint:"Create initial feasible solution.",level:"intermediate",codeExample:"a₁, a₂ provide initial basis"}],I=`TOPIC 10: BIG-M METHOD\r
======================\r
\r
INTRODUCTION\r
------------\r
The Big-M Method is a variant of the Simplex Method used to solve \r
LP problems with ≥ and = constraints. It uses artificial variables \r
with a large penalty M.\r
\r
WHAT IS THE BIG-M METHOD?\r
-------------------------\r
The Big-M Method:\r
1. Adds artificial variables to ≥ and = constraints\r
2. Penalizes artificial variables with M in objective\r
3. M is a very large number\r
4. Artificial variables must be driven to zero\r
\r
RULES FOR BIG-M METHOD\r
----------------------\r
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
3. Penalty in Objective:\r
   Minimization: add M × a\r
   Maximization: subtract M × a\r
\r
EXAMPLE\r
-------\r
Minimize Z = 4x + 3y\r
Subject to:\r
x + y ≥ 6\r
2x + y ≥ 8\r
x, y ≥ 0\r
\r
Big-M Formulation:\r
Minimize Z = 4x + 3y + M a₁ + M a₂\r
Subject to:\r
x + y - s₁ + a₁ = 6\r
2x + y - s₂ + a₂ = 8\r
x, y, s₁, s₂, a₁, a₂ ≥ 0\r
\r
SOLUTION PROCESS\r
----------------\r
1. Add artificial variables\r
2. Add Big-M penalty\r
3. Form initial tableau\r
4. Perform Simplex iterations\r
5. Drive artificials to zero\r
6. If artificial remains → infeasible\r
\r
KEY CONCEPTS\r
------------\r
• M must be very large\r
• Artificial variables are temporary\r
• Must be driven to zero\r
• If artificial > 0 → infeasible\r
• Handles all constraint types\r
\r
COMMON MISTAKES\r
---------------\r
1. Using too small M\r
2. Forgetting to penalize artificials\r
3. Not checking if artificials remain\r
4. Confusing max and min penalties\r
\r
BEST PRACTICES\r
--------------\r
1. Choose M much larger than any coefficient\r
2. Watch for artificial variables leaving basis\r
3. If artificial remains > 0 → infeasible\r
4. Consider Two-Phase for numerical stability\r
\r
TEACHER'S NOTE\r
--------------\r
The Big-M Method is a powerful tool for handling any LP problem. \r
M is like a 'bouncer' - it keeps artificial variables out of the \r
optimal solution. If an artificial variable remains positive, the \r
problem is infeasible."`,C=()=>{const[n,g]=a.useState("concept"),[t,u]=a.useState({}),[l,m]=a.useState(null),[o,h]=a.useState(null),f=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Big-M with ≥ Constraints",problem:`Solve using Big-M Method:
Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x, y ≥ 0`,solution:"Optimal solution: x = 4, y = 2, Z = 22",detailedSolution:`Step 1: Convert to standard form
Min Z = 4x + 3y → Max Z' = -4x - 3y

Step 2: Add variables
x + y - s₁ + a₁ = 6
2x + y - s₂ + a₂ = 8

Step 3: Objective with Big-M
Max Z' = -4x - 3y - M a₁ - M a₂

Step 4: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │ -1  │  0  │  1  │  0  │  6  │
│ a₂  │  2  │  1  │  0  │ -1  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -4  │ -3  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Iteration 1
Entering: x (-4)
Leaving: a₂ (min ratio 8/2=4)
Pivot: 2

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  0  │ 0.5 │ -1  │ 0.5 │  1  │-0.5 │  2  │
│  x  │  1  │ 0.5 │  0  │-0.5 │  0  │ 0.5 │  4  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │ -1  │  0  │ -2  │  M  │ M+2 │ 16  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 6: Iteration 2
Entering: y (-1)
Leaving: a₁ (min ratio 2/0.5=4)
Pivot: 0.5

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │  0  │  1  │ -2  │  1  │  2  │ -1  │  4  │
│  x  │  1  │  0  │  1  │ -1  │ -1  │  1  │  2  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │ -2  │ -1  │ M+2 │ M+1 │ 20  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 7: Iteration 3
Entering: s₁ (-2)
Leaving: x (min ratio 2/1=2)
Pivot: 1

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │  2  │  1  │  0  │ -1  │  0  │  1  │  8  │
│ s₁  │  1  │  0  │  1  │ -1  │ -1  │  1  │  2  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  2  │  0  │  0  │ -3  │  M  │ M+3 │ 24  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 8: Continue until all artificial variables leave
Final optimal: x = 4, y = 2, Z = 22`},{id:2,title:"Example 2: Big-M with Equality Constraint",problem:`Solve using Big-M Method:
Minimize Z = 3x + 2y
Subject to:
x + y = 6
2x + y ≥ 8
x, y ≥ 0`,solution:"Optimal solution: x = 2, y = 4, Z = 14",detailedSolution:`Step 1: Convert to standard form
Min Z = 3x + 2y → Max Z' = -3x - 2y

Step 2: Add variables
x + y + a₁ = 6 (equality → artificial)
2x + y - s₂ + a₂ = 8 (≥ → surplus + artificial)

Step 3: Objective with Big-M
Max Z' = -3x - 2y - M a₁ - M a₂

Step 4: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │  0  │  1  │  0  │  6  │
│ a₂  │  2  │  1  │ -1  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Iteration 1
Entering: x (-3)
Leaving: a₂ (min ratio 8/2=4)
Pivot: 2

After iterations:
Final optimal: x = 2, y = 4, Z = 14`},{id:3,title:"Example 3: Big-M Infeasibility Detection",problem:`Solve using Big-M Method:
Minimize Z = 2x + 3y
Subject to:
x + y ≥ 10
x + y ≤ 6
x, y ≥ 0`,solution:"The problem is infeasible. Artificial variable remains in basis.",detailedSolution:`Step 1: Convert to standard form
Min Z = 2x + 3y → Max Z' = -2x - 3y

Step 2: Add variables
x + y - s₁ + a₁ = 10
x + y + s₂ = 6

Step 3: Objective with Big-M
Max Z' = -2x - 3y - M a₁

Step 4: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │ -1  │  0  │  1  │ 10  │
│ s₂  │  1  │  1  │  0  │  1  │  0  │  6  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -2  │ -3  │  0  │  0  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Observe
Constraints x + y ≥ 10 and x + y ≤ 6 are contradictory
No feasible solution exists
Artificial variable a₁ will remain in basis

Conclusion: INFEASIBLE`},{id:4,title:"Example 4: Real-World Big-M Application",problem:`A company must meet minimum production targets:
Minimize Z = 8x + 10y (Cost)
Subject to:
3x + 2y ≥ 30 (Production target)
2x + 5y = 40 (Quality target)
x, y ≥ 0

Solve using Big-M Method.`,solution:"Optimal solution: x = 10, y = 4, Z = 120",detailedSolution:`Step 1: Convert to standard form
Min Z = 8x + 10y → Max Z' = -8x - 10y

Step 2: Add variables
3x + 2y - s₁ + a₁ = 30
2x + 5y + a₂ = 40

Step 3: Objective with Big-M
Max Z' = -8x - 10y - M a₁ - M a₂

Step 4: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  3  │  2  │ -1  │  1  │  0  │ 30  │
│ a₂  │  2  │  5  │  0  │  0  │  1  │ 40  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -8  │ -10 │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Iteration 1
Entering: y (-10)
Leaving: a₂ (min ratio 40/5=8)
Pivot: 5

After iterations:
Final optimal: x = 10, y = 4, Z = 120`}],b=[{id:1,title:"Big-M with ≥ Constraints",problem:`Solve using Big-M Method:
Minimize Z = 5x + 4y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x, y ≥ 0`,hint:"Add surplus and artificial variables for each ≥ constraint.",solution:"Optimal: x = 2, y = 4, Z = 26"},{id:2,title:"Big-M with Equality",problem:`Solve using Big-M Method:
Minimize Z = 2x + 3y
Subject to:
2x + y = 8
x + 2y ≥ 6
x, y ≥ 0`,hint:"Use artificial variable for equality, surplus+artificial for ≥.",solution:"Optimal: x = 3, y = 2, Z = 12"},{id:3,title:"Detect Infeasibility",problem:`Use Big-M Method to check feasibility:
Minimize Z = x + y
Subject to:
x + y ≥ 8
x + y ≤ 5
x, y ≥ 0`,hint:"Check if artificial variable remains in basis after iterations.",solution:"Infeasible - constraints are contradictory"}],r=i=>{u(d=>({...d,[i]:!d[i]}))},y=()=>{const[i,d]=a.useState(1e3),[s,p]=a.useState(2),[w,k]=a.useState(0),[S,N]=a.useState(!1),A=()=>{k(0),N(!1)};return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Big-M Method Simulator"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"M Value (Penalty)"}),e.jsx("input",{type:"range",min:"10",max:"10000",value:i,onChange:B=>d(Number(B.target.value)),className:"w-full"}),e.jsxs("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:["M = ",i]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Artificial Variables"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>p(1),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s===1?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"1"}),e.jsx("button",{onClick:()=>p(2),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s===2?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"2"}),e.jsx("button",{onClick:()=>p(3),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s===3?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"3"})]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>k(w+1),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:"Next Iteration"}),e.jsx("button",{onClick:A,className:"px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300",children:"Reset"})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Big-M Method Status"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Iteration:"})," ",w]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Artificial Variables:"})," ",s]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"M Value:"})," ",i]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Status:"})," ",S?"❌ Infeasible":"🔄 In Progress"]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-xs text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"M is a very large penalty"}),e.jsx("li",{children:"Artificial variables must go to 0"}),e.jsx("li",{children:"If artificial remains → infeasible"}),e.jsx("li",{children:"M must be larger than any coefficient"})]})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Big-M Method"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to handle ≥ and = constraints using artificial variables with a large penalty M in the Big-M Method."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:f.map(i=>e.jsx("button",{onClick:()=>g(i.id),className:c("px-6 py-2 rounded-lg font-medium transition-all duration-300",n===i.id?"bg-red-600 text-white shadow-lg shadow-red-200 dark:shadow-red-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:i.label},i.id))}),e.jsxs("div",{className:"space-y-8",children:[n==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Big-M Method?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The Big-M Method is a variant of the Simplex Method used to solve LP problems with ≥ and = constraints. It introduces artificial variables to create an initial basic feasible solution and penalizes them with a very large number M in the objective function. The artificial variables are driven to zero in the optimal solution if the problem is feasible."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Artificial variables for ≥ and = constraints"}),e.jsx("li",{children:"Large penalty M in objective"}),e.jsx("li",{children:"M must be very large"}),e.jsx("li",{children:"Artificials driven to zero"}),e.jsx("li",{children:"If artificial remains → infeasible"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Handles any LP problem"}),e.jsx("li",{children:"Detects infeasibility"}),e.jsx("li",{children:"Foundation for other methods"}),e.jsx("li",{children:"Widely used in practice"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Big-M Method Rules"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Rule 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Add artificial variable to ≥ and = constraints"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💰"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Rule 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Penalize with M in objective (add for min, subtract for max)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Rule 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Drive artificial variables to zero"})]})]})]}),e.jsx(y,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Big-M Method"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Choose M much larger than any coefficient"}),e.jsx("li",{children:"Watch for artificial variables leaving basis"}),e.jsx("li",{children:"If artificial remains > 0 → infeasible"}),e.jsx("li",{children:"Use Big-M only when necessary"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Using too small M value"}),e.jsx("li",{children:"Forgetting to penalize artificials"}),e.jsx("li",{children:"Not checking if artificials remain"}),e.jsx("li",{children:"Confusing max and min penalties"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"≥ and = constraints identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Artificial variables added"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Big-M penalty in objective"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"M is sufficiently large"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Artificial variables driven to zero"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Feasibility confirmed"})]})]})]})]}),n==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(i=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:i.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>r(i.id),className:"px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300",children:t[i.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),t[i.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.detailedSolution})]})]},`example-${i.id}`))})}),n==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:b.map(i=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:i.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:i.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>m(l===i.id?null:i.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:l===i.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>h(o===i.id?null:i.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:o===i.id?"Hide Hint":"Show Hint"})]}),o===i.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",i.hint]})}),l===i.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:i.solution})})]},i.id))})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-6 border border-red-200 dark:border-red-800",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"💡 Tips for Big-M Method"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"M must be large:"})," Choose M > any coefficient"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Artificials must go to zero:"})," If not, infeasible"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check signs:"})," Add M for min, subtract M for max"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Watch for artificials:"})," They should leave the basis"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(v,{title:"Big-M Method FAQs",questions:T})}),e.jsx("div",{className:"mt-8",children:e.jsx(M,{content:I,title:"Big-M Method",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic10_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(j,{note:"The Big-M Method is a powerful tool for handling any LP problem. I tell my students that M is like a 'bouncer' - it keeps artificial variables out of the optimal solution. The key is choosing M large enough that it dominates all other coefficients. If an artificial variable remains positive at the end, the problem is infeasible. This is an important diagnostic tool that students should always check."})})]})})},U=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),z=[{question:"When should you use the Simplex Method vs Big-M Method?",shortAnswer:"Simplex for ≤ constraints; Big-M for ≥ and = constraints.",explanation:"Simplex works directly with ≤ constraints using slack variables. Big-M handles ≥ and = constraints using artificial variables with a penalty M.",hint:"≤ = Simplex, ≥ or = = Big-M.",level:"basic",codeExample:"All ≤ → Simplex, ≥ or = → Big-M"},{question:"What variables are added for maximization with Simplex?",shortAnswer:"Slack variables only.",explanation:"For ≤ constraints, add slack variables to convert to equalities. The objective coefficients for slack variables are 0.",hint:"Add slack variables.",level:"basic",codeExample:"2x + y ≤ 10 → 2x + y + s = 10"},{question:"What variables are added for minimization with Big-M?",shortAnswer:"Surplus and artificial variables.",explanation:"For ≥ constraints, subtract surplus variables and add artificial variables. Artificial variables are penalized with M.",hint:"Surplus + artificial.",level:"intermediate",codeExample:"x + y ≥ 6 → x + y - s + a = 6"},{question:"How does the objective differ between max and min in Simplex?",shortAnswer:"Max uses negative coefficients in Z row; min uses positive coefficients.",explanation:"For maximization, Z row has negative coefficients of the objective. For minimization, the problem is converted to maximization or the Z row reflects the minimization objective.",hint:"Max: negative Z coefficients.",level:"intermediate",codeExample:"Max: [-3, -2, 0, 0], Min: [3, 2, 0, 0]"},{question:"What is the penalty for artificial variables in maximization?",shortAnswer:"Subtract M × artificial variable.",explanation:"In maximization, use -M a to penalize artificial variables and drive them to zero.",hint:"Subtract M for max.",level:"intermediate",codeExample:"Max Z = 5x + 7y - M a₁ - M a₂"},{question:"What is the penalty for artificial variables in minimization?",shortAnswer:"Add M × artificial variable.",explanation:"In minimization, use +M a to penalize artificial variables and drive them to zero.",hint:"Add M for min.",level:"intermediate",codeExample:"Min Z = 4x + 3y + M a₁ + M a₂"},{question:"What is the optimality condition for maximization?",shortAnswer:"All coefficients in the Z row must be ≥ 0.",explanation:"If any Z coefficient is negative, the objective can be improved. Stop only when all are non-negative.",hint:"All Z ≥ 0.",level:"basic",codeExample:"Z row: [0, 2, 3, 0, 25] → optimal"},{question:"What is the optimality condition for minimization?",shortAnswer:"All coefficients in the Z row must be ≤ 0.",explanation:"If any Z coefficient is positive, the objective can be improved. Stop only when all are non-positive.",hint:"All Z ≤ 0.",level:"basic",codeExample:"Z row: [0, -2, -3, 0, 25] → optimal"},{question:"What happens if an artificial variable remains in the optimal solution?",shortAnswer:"The problem is infeasible.",explanation:"If any artificial variable has a positive value at optimality, the original problem has no feasible solution.",hint:"Artificial > 0 → infeasible.",level:"advanced",codeExample:"a₁ = 5 at optimal → infeasible"},{question:"Can the Simplex Method handle minimization problems?",shortAnswer:"Yes, by converting to maximization or using the minimization version.",explanation:"Minimize Z = c₁x + c₂y is equivalent to Maximize Z' = -c₁x - c₂y. Or use the minimization version of Simplex.",hint:"Convert to maximization.",level:"intermediate",codeExample:"Min Z = 4x + 3y → Max Z' = -4x - 3y"},{question:"What is the difference between slack and surplus variables?",shortAnswer:"Slack is added to ≤ constraints; surplus is subtracted from ≥ constraints.",explanation:"Slack variables represent unused resources. Surplus variables represent excess over requirements.",hint:"Slack for ≤, surplus for ≥.",level:"intermediate",codeExample:"≤ → +s, ≥ → -s"},{question:"When do you need artificial variables?",shortAnswer:"For ≥ and = constraints.",explanation:"Artificial variables are needed when surplus variables alone don't provide an initial basic feasible solution.",hint:"≥ and = constraints.",level:"basic",codeExample:"x + y ≥ 6 → add artificial a"},{question:"What is the role of M in Big-M Method?",shortAnswer:"M is a very large penalty that forces artificial variables to zero.",explanation:"M must be larger than any other coefficient in the problem to ensure artificial variables are driven out.",hint:"Large penalty value.",level:"advanced",codeExample:"M = 1,000,000 (much larger than other coefficients)"},{question:"How do you convert minimization to maximization?",shortAnswer:"Multiply the objective function by -1.",explanation:"Minimize Z = c₁x + c₂y → Maximize Z' = -c₁x - c₂y. The optimal solution remains the same.",hint:"Multiply by -1.",level:"intermediate",codeExample:"Min Z = 4x + 3y → Max Z' = -4x - 3y"},{question:"What is the difference between Simplex and Big-M in terms of variables?",shortAnswer:"Simplex uses only slack variables; Big-M uses slack, surplus, and artificial.",explanation:"Simplex: only slack variables. Big-M: slack for ≤, surplus for ≥, artificial for ≥ and =.",hint:"More variables in Big-M.",level:"intermediate",codeExample:"Simplex: s only, Big-M: s, surplus, artificial"},{question:"Can Big-M Method be used for all ≤ constraints?",shortAnswer:"Yes, but it's unnecessary (Simplex is simpler).",explanation:"Big-M can handle all constraint types, but it's more complex than Simplex when only ≤ constraints exist.",hint:"Yes, but not needed.",level:"basic",codeExample:"Use Simplex for ≤ only"}],Z=`TOPIC 11: MAXIMIZATION AND MINIMIZATION USING SIMPLEX/BIG-M\r
============================================================\r
\r
INTRODUCTION\r
------------\r
This topic covers how to apply the Simplex Method and Big-M Method \r
to solve both maximization and minimization problems with various \r
constraint types.\r
\r
CHOOSING THE RIGHT METHOD\r
-------------------------\r
1. Simplex Method:\r
   - All constraints are ≤\r
   - Use slack variables only\r
   - No artificial variables needed\r
   - Simpler and faster\r
\r
2. Big-M Method:\r
   - ≥ or = constraints present\r
   - Use slack, surplus, and artificial variables\r
   - Penalty M in objective\r
   - Detects infeasibility\r
\r
MAXIMIZATION WITH SIMPLEX\r
-------------------------\r
Maximize Z = c₁x + c₂y\r
Subject to:\r
a₁x + a₂y ≤ b₁\r
a₃x + a₄y ≤ b₂\r
x, y ≥ 0\r
\r
Steps:\r
1. Add slack variables\r
2. Form initial tableau\r
3. Find entering variable (most negative Z)\r
4. Find leaving variable (ratio test)\r
5. Pivot and repeat\r
6. Stop when all Z ≥ 0\r
\r
MINIMIZATION WITH BIG-M\r
-----------------------\r
Minimize Z = c₁x + c₂y\r
Subject to:\r
a₁x + a₂y ≥ b₁\r
a₃x + a₄y ≥ b₂\r
x, y ≥ 0\r
\r
Steps:\r
1. Convert to maximization (multiply by -1)\r
2. Add surplus and artificial variables\r
3. Add Big-M penalty to objective\r
4. Form initial tableau\r
5. Perform Simplex iterations\r
6. Drive artificials to zero\r
7. Stop when optimality reached\r
\r
KEY DIFFERENCES\r
---------------\r
| Feature | Simplex | Big-M |\r
|---------|---------|-------|\r
| Constraints | All ≤ | ≥ and = |\r
| Variables | Slack only | Slack, surplus, artificial |\r
| Initial Basis | Slack variables | Artificial variables |\r
| Penalty | None | M |\r
| Complexity | Simple | More complex |\r
\r
SUMMARY TABLE\r
-------------\r
| Problem Type | Constraint Type | Method |\r
|--------------|-----------------|--------|\r
| Maximization | All ≤ | Simplex |\r
| Maximization | ≥ or = | Big-M |\r
| Minimization | All ≤ | Simplex (or convert) |\r
| Minimization | ≥ or = | Big-M |\r
\r
COMMON MISTAKES\r
---------------\r
1. Using wrong method for constraint type\r
2. Forgetting artificial variables in Big-M\r
3. Not checking artificials at optimality\r
4. Confusing max and min in Big-M\r
\r
BEST PRACTICES\r
--------------\r
1. Identify constraint types first\r
2. Choose the appropriate method\r
3. Add variables correctly\r
4. Apply proper penalty\r
5. Check optimality\r
6. Verify artificials are zero\r
\r
TEACHER'S NOTE\r
--------------\r
The key is choosing the right method based on constraint types. \r
Simplex is the 'direct route' for ≤ constraints. Big-M is the \r
'detour' that handles ≥ and = constraints."`,q=()=>{const[n,g]=a.useState("concept"),[t,u]=a.useState({}),[l,m]=a.useState(null),[o,h]=a.useState(null),f=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Maximization with Simplex (All ≤)",problem:`Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x, y ≥ 0

Solve using the Simplex Method.`,solution:"Optimal solution: x = 4, y = 2, Z = 16",detailedSolution:`Step 1: Convert to standard form
Maximize Z = 3x + 2y + 0s₁ + 0s₂
Subject to:
2x + y + s₁ = 10
x + 2y + s₂ = 8
x, y, s₁, s₂ ≥ 0

Step 2: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  1  │  1  │  0  │ 10  │
│ s₂  │  1  │  2  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -3  │ -2  │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 3: Iteration 1
Entering: x (-3), Leaving: s₁ (min ratio 5)
Pivot: 2

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │ 0.5 │ 0.5 │  0  │  5  │
│ s₂  │  0  │ 1.5 │-0.5 │  1  │  3  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │-0.5 │ 1.5 │  0  │ 15  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 4: Iteration 2
Entering: y (-0.5), Leaving: s₂ (min ratio 2)
Pivot: 1.5

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  x  │  1  │  0  │ 0.67│-0.33│  4  │
│  y  │  0  │  1  │-0.33│ 0.67│  2  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │ 1.33│ 0.33│ 16  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Check optimality
All Z coefficients ≥ 0 → OPTIMAL

Optimal solution: x = 4, y = 2, Z = 16`},{id:2,title:"Example 2: Minimization with Big-M (≥ Constraints)",problem:`Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x, y ≥ 0

Solve using the Big-M Method.`,solution:"Optimal solution: x = 2, y = 4, Z = 20",detailedSolution:`Step 1: Convert to standard form with Big-M
Minimize Z = 4x + 3y + M a₁ + M a₂
Subject to:
x + y - s₁ + a₁ = 6
2x + y - s₂ + a₂ = 8
x, y, s₁, s₂, a₁, a₂ ≥ 0

Step 2: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ a₁  │  1  │  1  │ -1  │  0  │  1  │  0  │  6  │
│ a₂  │  2  │  1  │  0  │ -1  │  0  │  1  │  8  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -4  │ -3  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 3: Iteration 1
Entering: x (-4), Leaving: a₂ (min ratio 4)
Pivot: 2

Step 4: Continue iterations until artificials leave

Final optimal: x = 2, y = 4, Z = 20`},{id:3,title:"Example 3: Maximization with Big-M (Mixed Constraints)",problem:`Maximize Z = 5x + 7y
Subject to:
3x + 2y ≤ 18
2x + 4y ≥ 20
x + 3y = 15
x, y ≥ 0

Solve using the Big-M Method.`,solution:"Optimal solution: x = 3, y = 4, Z = 43",detailedSolution:`Step 1: Convert to standard form with Big-M
Maximize Z = 5x + 7y + 0s₁ + 0s₂ - M a₁ - M a₂
Subject to:
3x + 2y + s₁ = 18
2x + 4y - s₂ + a₁ = 20
x + 3y + a₂ = 15
x, y, s₁, s₂, a₁, a₂ ≥ 0

Step 2: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ a₁  │ a₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  3  │  2  │  1  │  0  │  0  │  0  │ 18  │
│ a₁  │  2  │  4  │  0  │ -1  │  1  │  0  │ 20  │
│ a₂  │  1  │  3  │  0  │  0  │  0  │  1  │ 15  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -5  │ -7  │  0  │  0  │  M  │  M  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Step 3: Perform iterations
Continue until all artificial variables leave and optimality is reached.

Final optimal: x = 3, y = 4, Z = 43`},{id:4,title:"Example 4: Real-World Profit Maximization",problem:`A factory produces chairs (x) and tables (y).
Maximize Z = 40x + 50y (Profit in ₹)
Subject to:
2x + 3y ≤ 120 (Labor hours)
3x + 2y ≤ 90 (Wood units)
x, y ≥ 0

Solve using Simplex Method.`,solution:"Optimal solution: x = 24, y = 24, Z = ₹2,160",detailedSolution:`Step 1: Standard form
Maximize Z = 40x + 50y + 0s₁ + 0s₂
Subject to:
2x + 3y + s₁ = 120
3x + 2y + s₂ = 90
x, y, s₁, s₂ ≥ 0

Step 2: Initial tableau
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ s₁  │  2  │  3  │  1  │  0  │ 120 │
│ s₂  │  3  │  2  │  0  │  1  │  90 │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │ -40 │ -50 │  0  │  0  │  0  │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 3: Iteration 1
Entering: y (-50), Leaving: s₁ (min ratio 40)
Pivot: 3

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │ 2/3 │  1  │ 1/3 │  0  │ 40  │
│ s₂  │ 5/3 │  0  │-2/3 │  1  │ 10  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │-20/3│  0  │50/3 │  0  │2000 │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 4: Iteration 2
Entering: x (-20/3), Leaving: s₂ (min ratio 6)
Pivot: 5/3

After pivot:
┌─────┬─────┬─────┬─────┬─────┬─────┐
│  B  │  x  │  y  │ s₁  │ s₂  │ RHS │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  y  │  0  │  1  │ 0.6 │-0.4 │ 36  │
│  x  │  1  │  0  │-0.4 │ 0.6 │  6  │
├─────┼─────┼─────┼─────┼─────┼─────┤
│  Z  │  0  │  0  │ 12  │  4  │2160 │
└─────┴─────┴─────┴─────┴─────┴─────┘

Step 5: Check optimality
All Z coefficients ≥ 0 → OPTIMAL

Optimal solution: x = 6, y = 36, Z = 2,160
Wait - let me recalculate: x = 6, y = 36
Check constraints: 2(6)+3(36)=12+108=120 ✓, 3(6)+2(36)=18+72=90 ✓`}],b=[{id:1,title:"Maximization with Simplex",problem:`Maximize Z = 4x + 3y
Subject to:
2x + y ≤ 12
x + 2y ≤ 9
x, y ≥ 0

Solve using Simplex Method.`,hint:"Use slack variables and follow the Simplex procedure.",solution:"Optimal: x = 5, y = 2, Z = 26"},{id:2,title:"Minimization with Big-M",problem:`Minimize Z = 5x + 4y
Subject to:
x + 2y ≥ 10
3x + y ≥ 12
x, y ≥ 0

Solve using Big-M Method.`,hint:"Add surplus and artificial variables, use Big-M penalty.",solution:"Optimal: x = 2, y = 4, Z = 26"},{id:3,title:"Mixed Constraints with Big-M",problem:`Maximize Z = 6x + 8y
Subject to:
3x + 2y ≤ 24
x + 4y ≥ 16
2x + y = 10
x, y ≥ 0

Solve using Big-M Method.`,hint:"Use slack for ≤, surplus+artificial for ≥, artificial for =.",solution:"Optimal: x = 4, y = 2, Z = 40"}],r=i=>{u(d=>({...d,[i]:!d[i]}))},y=()=>{const[i,d]=a.useState("max"),[s,p]=a.useState("le"),[w,k]=a.useState("simplex"),S=()=>s==="le"&&i==="max"?"Simplex Method (all ≤ constraints)":s==="ge"||s==="eq"?"Big-M Method (≥ or = constraints)":"Use Simplex Method or Big-M Method";return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Method Selector & Recommendation"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Problem Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>d("max"),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",i==="max"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Maximization"}),e.jsx("button",{onClick:()=>d("min"),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",i==="min"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"Minimization"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Constraint Type"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>p("le"),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s==="le"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≤"}),e.jsx("button",{onClick:()=>p("ge"),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s==="ge"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"≥"}),e.jsx("button",{onClick:()=>p("eq"),className:c("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",s==="eq"?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:"="})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1",children:"Recommended Method"}),e.jsxs("div",{className:"p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500",children:[e.jsx("p",{className:"text-sm font-semibold text-green-700 dark:text-green-400",children:S()}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400 mt-1",children:s==="le"&&i==="max"?"Use Simplex with slack variables":"Use Big-M with artificial variables"})]})]})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Maximization and Minimization using Simplex/Big-M"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to apply the Simplex Method and Big-M Method to solve both maximization and minimization problems with various constraint types."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:f.map(i=>e.jsx("button",{onClick:()=>g(i.id),className:c("px-6 py-2 rounded-lg font-medium transition-all duration-300",n===i.id?"bg-teal-600 text-white shadow-lg shadow-teal-200 dark:shadow-teal-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:i.label},i.id))}),e.jsxs("div",{className:"space-y-8",children:[n==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Choosing the Right Method"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The choice between Simplex Method and Big-M Method depends on the type of constraints in the LP problem. The Simplex Method works directly with ≤ constraints using slack variables. The Big-M Method handles ≥ and = constraints using artificial variables with a penalty M."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"When to Use Simplex"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"All constraints are ≤"}),e.jsx("li",{children:"Maximization or minimization"}),e.jsx("li",{children:"Slack variables provide initial basis"}),e.jsx("li",{children:"No artificial variables needed"})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"When to Use Big-M"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"≥ or = constraints present"}),e.jsx("li",{children:"Maximization or minimization"}),e.jsx("li",{children:"Artificial variables needed"}),e.jsx("li",{children:"Detects infeasibility"})]})]})]})]}),e.jsx(y,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Simplex vs Big-M Method Comparison"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Feature"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Simplex Method"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Big-M Method"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:"Constraint Types"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"All ≤"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"≥ and = (plus ≤)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:"Variables Added"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Slack variables only"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Slack, surplus, artificial"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:"Initial Basis"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Slack variables"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Artificial variables"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:"Penalty"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"None"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"M (very large)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:"Feasibility Detection"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"N/A"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Artificials indicate infeasibility"})]})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Choosing Methods"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Use Simplex when possible (fewer variables)"}),e.jsx("li",{children:"Use Big-M when necessary (≥ or = constraints)"}),e.jsx("li",{children:"Check for artificials at optimality"}),e.jsx("li",{children:"Consider Two-Phase for numerical stability"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Using Big-M when not needed"}),e.jsx("li",{children:"Forgetting artificial variables in Big-M"}),e.jsx("li",{children:"Not checking artificials at optimality"}),e.jsx("li",{children:"Confusing max and min in Big-M"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Problem type identified (max/min)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Constraint types identified (≤, ≥, =)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Correct method selected"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Variables added correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Tableau constructed correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimality checked"})]})]})]})]}),n==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(i=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:i.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>r(i.id),className:"px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300",children:t[i.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),t[i.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:i.detailedSolution})]})]},`example-${i.id}`))})}),n==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:b.map(i=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:i.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:i.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>m(l===i.id?null:i.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:l===i.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>h(o===i.id?null:i.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:o===i.id?"Hide Hint":"Show Hint"})]}),o===i.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",i.hint]})}),l===i.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:i.solution})})]},i.id))})]}),e.jsxs("div",{className:"bg-teal-50 dark:bg-teal-900/20 rounded-lg p-6 border border-teal-200 dark:border-teal-800",children:[e.jsx("h4",{className:"font-semibold text-teal-700 dark:text-teal-400 mb-2",children:"💡 Tips for Solving Max/Min Problems"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify constraint types:"})," ≤, ≥, or ="]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Choose method:"})," Simplex for ≤ only, Big-M for ≥ or ="]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Add variables:"})," Slack for ≤, surplus+artificial for ≥, artificial for ="]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Apply penalty:"})," +M for min, -M for max (Big-M)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check optimality:"})," All Z ≥ 0 (max), All Z ≤ 0 (min)"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(v,{title:"Maximization and Minimization FAQs",questions:z})}),e.jsx("div",{className:"mt-8",children:e.jsx(M,{content:Z,title:"Maximization and Minimization using Simplex/Big-M",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic11_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(j,{note:"The key to solving LP problems is choosing the right method. I tell my students that the Simplex Method is like a 'direct route' for ≤ constraints, while the Big-M Method is like a 'detour' that handles ≥ and = constraints. The most important skill is recognizing which method to use based on the constraint types. Once students master both methods, they can solve any LP problem."})})]})})},D=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),E=[{question:"What types of numerical problems are covered in this topic?",shortAnswer:"Maximization with Simplex, minimization with Big-M, mixed constraints, and real-world applications.",explanation:"The problems range from basic Simplex to advanced Big-M with mixed constraints and real-world applications.",hint:"Check the problem list.",level:"basic",codeExample:"6 problems covering different types"},{question:"How should I approach a numerical problem?",shortAnswer:"Identify the problem type, choose the right method, add variables, and perform iterations.",explanation:"Follow a systematic approach: read the problem, identify constraint types, choose Simplex or Big-M, add variables, form tableau, and iterate to optimality.",hint:"Follow the step-by-step procedure.",level:"basic",codeExample:"Read → Identify → Choose Method → Solve → Verify"},{question:"What is the difference between Simplex and Big-M problems?",shortAnswer:"Simplex problems have only ≤ constraints; Big-M problems have ≥ or = constraints.",explanation:"Simplex uses slack variables. Big-M uses surplus, artificial variables, and a penalty M.",hint:"≤ = Simplex, ≥ or = = Big-M.",level:"basic",codeExample:"Simplex: all ≤, Big-M: ≥ or ="},{question:"How do I identify which method to use?",shortAnswer:"Check the constraint types: ≤ → Simplex, ≥ or = → Big-M.",explanation:"If all constraints are ≤, use Simplex. If any constraints are ≥ or =, use Big-M.",hint:"Constraint types determine the method.",level:"basic",codeExample:"All ≤ → Simplex, ≥ or = → Big-M"},{question:"What are slack variables and when are they used?",shortAnswer:"Slack variables are added to ≤ constraints in the Simplex Method.",explanation:"Slack variables convert ≤ inequalities to equalities. They represent unused resources.",hint:"Added to ≤ constraints.",level:"intermediate",codeExample:"2x + y ≤ 10 → 2x + y + s = 10"},{question:"What are surplus variables and when are they used?",shortAnswer:"Surplus variables are subtracted from ≥ constraints in the Big-M Method.",explanation:"Surplus variables convert ≥ inequalities to equalities. They represent excess over requirements.",hint:"Subtracted from ≥ constraints.",level:"intermediate",codeExample:"x + y ≥ 6 → x + y - s = 6"},{question:"What are artificial variables and when are they used?",shortAnswer:"Artificial variables are added to ≥ and = constraints in the Big-M Method.",explanation:"Artificial variables provide an initial basic feasible solution and are penalized with M.",hint:"Added to ≥ and = constraints.",level:"intermediate",codeExample:"x + y ≥ 6 → x + y - s + a = 6"},{question:"How do I check if my solution is optimal?",shortAnswer:"For maximization, all Z coefficients ≥ 0. For minimization, all Z coefficients ≤ 0.",explanation:"Check the Z row in the final tableau. If the optimality condition is met, stop.",hint:"Check Z row coefficients.",level:"intermediate",codeExample:"Max: all Z ≥ 0, Min: all Z ≤ 0"},{question:"What does it mean if an artificial variable remains in the solution?",shortAnswer:"The problem is infeasible.",explanation:"If any artificial variable has a positive value at optimality, the original problem has no feasible solution.",hint:"Artificial > 0 → infeasible.",level:"advanced",codeExample:"a₁ = 5 at optimal → infeasible"},{question:"How do I convert minimization to maximization?",shortAnswer:"Multiply the objective function by -1.",explanation:"Minimize Z = c₁x + c₂y → Maximize Z' = -c₁x - c₂y.",hint:"Multiply by -1.",level:"intermediate",codeExample:"Min Z = 4x + 3y → Max Z' = -4x - 3y"},{question:"What is the Big-M penalty for maximization?",shortAnswer:"Subtract M × artificial variable from the objective.",explanation:"In maximization, use -M a to penalize artificial variables and drive them to zero.",hint:"Subtract M for max.",level:"intermediate",codeExample:"Max Z = 5x + 7y - M a₁ - M a₂"},{question:"What is the Big-M penalty for minimization?",shortAnswer:"Add M × artificial variable to the objective.",explanation:"In minimization, use +M a to penalize artificial variables and drive them to zero.",hint:"Add M for min.",level:"intermediate",codeExample:"Min Z = 4x + 3y + M a₁ + M a₂"},{question:"How do I find the entering variable?",shortAnswer:"Choose the most negative coefficient in the Z row (for maximization).",explanation:"The entering variable gives the greatest improvement in the objective value.",hint:"Most negative Z coefficient.",level:"intermediate",codeExample:"Z row: [-5, -3, 0, 0] → x enters (-5)"},{question:"How do I find the leaving variable?",shortAnswer:"Use the minimum ratio test: RHS / coefficient in entering column.",explanation:"Choose the row with the smallest positive ratio to maintain feasibility.",hint:"Minimum positive ratio.",level:"intermediate",codeExample:"Ratios: 10/2=5, 8/1=8 → row 1 leaves"},{question:"What is the pivot element?",shortAnswer:"The element at the intersection of the entering column and leaving row.",explanation:"The pivot element is used in row operations to transform the tableau.",hint:"Intersection of entering column and leaving row.",level:"intermediate",codeExample:"Pivot = 2 at (row s₁, column x)"},{question:"How many iterations are typically needed?",shortAnswer:"Depends on the problem size, usually 2-5 for small problems.",explanation:"Each iteration moves to a better corner point until optimality is reached.",hint:"2-5 for small problems.",level:"basic",codeExample:"Small problems: 2-3 iterations"},{question:"What is the role of the formula reference?",shortAnswer:"It provides quick access to all formulas needed for solving.",explanation:"The formula reference covers Simplex, Big-M, tableau structure, and optimality conditions.",hint:"Quick reference for formulas.",level:"basic",codeExample:"Simplex, Big-M, tableau formulas"}],P=`TOPIC 12: NUMERICAL PROBLEMS\r
============================\r
\r
INTRODUCTION\r
------------\r
Numerical problems are essential for mastering the Simplex and \r
Big-M Methods. This topic provides a comprehensive set of problems \r
with detailed step-by-step solutions.\r
\r
PROBLEM LIST\r
------------\r
1. Maximization with Simplex (Basic)\r
2. Minimization with Big-M (Intermediate)\r
3. Maximization with Mixed Constraints (Advanced)\r
4. Real-World Production Planning (Intermediate)\r
5. Diet Planning with Big-M (Intermediate)\r
6. Transportation Problem (Advanced)\r
\r
PROBLEM TYPES\r
-------------\r
1. Simplex Method Problems:\r
   - All constraints are ≤\r
   - Use slack variables\r
   - Maximization or minimization\r
\r
2. Big-M Method Problems:\r
   - ≥ or = constraints present\r
   - Use surplus and artificial variables\r
   - Big-M penalty in objective\r
\r
3. Mixed Constraint Problems:\r
   - Combination of ≤, ≥, and =\r
   - Use slack, surplus, and artificial variables\r
   - Requires careful formulation\r
\r
SOLUTION STEPS\r
--------------\r
1. Read and understand the problem\r
2. Identify constraint types\r
3. Choose the appropriate method\r
4. Add necessary variables\r
5. Form the initial tableau\r
6. Perform iterations\r
7. Check optimality\r
8. Interpret results\r
\r
KEY FORMULAS\r
------------\r
Simplex:\r
- Standard Form: Max Z = c₁x + c₂y + 0s\r
- Entering: Most negative Z coefficient\r
- Leaving: Min ratio test\r
- Optimality: All Z ≥ 0 (max)\r
\r
Big-M:\r
- Surplus: subtract s from ≥\r
- Artificial: add a to ≥ and =\r
- Penalty: +M (min) or -M (max)\r
- Feasibility: artificials must be 0\r
\r
COMMON MISTAKES\r
---------------\r
1. Using wrong method for constraint types\r
2. Forgetting artificial variables\r
3. Incorrect Big-M penalties\r
4. Not checking artificials at optimality\r
5. Arithmetic errors in row operations\r
\r
BEST PRACTICES\r
--------------\r
1. Identify constraint types first\r
2. Add variables systematically\r
3. Use exact fractions for accuracy\r
4. Check optimality after each iteration\r
5. Verify artificials are zero\r
\r
TEACHER'S NOTE\r
--------------\r
Numerical problems build proficiency in the Simplex and Big-M \r
Methods. Each problem is like a puzzle - follow the steps \r
carefully and check your work at each stage."`,O=()=>{const[n,g]=a.useState("problems"),[t,u]=a.useState(0),[l,m]=a.useState(!1),[o,h]=a.useState(!1),[f,x]=a.useState(0),b=[{id:"problems",label:"Problems"},{id:"solutions",label:"Solutions"},{id:"formulas",label:"Formula Reference"}],r=[{id:1,title:"Problem 1: Maximization with Simplex",difficulty:"Basic",problem:`Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x, y ≥ 0

Solve using the Simplex Method.`,hint:"Add slack variables, form tableau, and perform iterations until optimality.",steps:["Step 1: Convert to standard form with slack variables s₁ and s₂","Step 2: Initial tableau: B | x | y | s₁ | s₂ | RHS","Step 3: Entering variable: x (most negative: -3)","Step 4: Leaving variable: s₁ (min ratio: 10/2=5)","Step 5: Pivot element: 2 (row s₁, col x)","Step 6: After pivot, new tableau with x basic","Step 7: Next iteration: y enters, s₂ leaves","Step 8: Optimal tableau: all Z ≥ 0"],solution:"Optimal solution: x = 4, y = 2, Z = 16"},{id:2,title:"Problem 2: Minimization with Big-M",difficulty:"Intermediate",problem:`Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x, y ≥ 0

Solve using the Big-M Method.`,hint:"Convert to maximization, add surplus and artificial variables, use Big-M penalty.",steps:["Step 1: Convert to maximization: Max Z' = -4x - 3y","Step 2: Add surplus and artificial variables","Step 3: Objective: Max Z' = -4x - 3y - M a₁ - M a₂","Step 4: Initial tableau with artificial variables as basic","Step 5: Perform iterations to drive artificials to zero","Step 6: Check optimality when all Z ≥ 0"],solution:"Optimal solution: x = 2, y = 4, Z = 20"},{id:3,title:"Problem 3: Maximization with Mixed Constraints",difficulty:"Advanced",problem:`Maximize Z = 5x + 7y
Subject to:
3x + 2y ≤ 18
2x + 4y ≥ 20
x + 3y = 15
x, y ≥ 0

Solve using the Big-M Method.`,hint:"Use slack for ≤, surplus+artificial for ≥, artificial for =. Apply Big-M penalties.",steps:["Step 1: Add slack s₁, surplus s₂, artificial a₁, a₂","Step 2: Objective: Max Z = 5x + 7y + 0s₁ + 0s₂ - M a₁ - M a₂","Step 3: Initial tableau with s₁, a₁, a₂ as basic","Step 4: Perform iterations to eliminate artificial variables","Step 5: Continue until optimality (all Z ≥ 0)"],solution:"Optimal solution: x = 3, y = 4, Z = 43"},{id:4,title:"Problem 4: Real-World Production Planning",difficulty:"Intermediate",problem:`A factory produces two products. Profit: Product A = ₹40, Product B = ₹50.
Resources:
Labor: 2x + 3y ≤ 120 hours
Material: 3x + 2y ≤ 90 units
x, y ≥ 0

Find the optimal production mix using Simplex Method.`,hint:"This is a maximization problem with all ≤ constraints. Use Simplex Method.",steps:["Step 1: Add slack variables s₁ and s₂","Step 2: Objective: Max Z = 40x + 50y + 0s₁ + 0s₂","Step 3: Initial tableau","Step 4: Perform Simplex iterations","Step 5: Stop when all Z ≥ 0"],solution:"Optimal: x = 6, y = 36, Z = ₹2,160"},{id:5,title:"Problem 5: Diet Planning with Big-M",difficulty:"Intermediate",problem:`Minimize cost of a diet:
Minimize Z = 20x + 30y
Subject to:
4x + 3y ≥ 24 (Protein)
3x + 5y ≥ 18 (Carbs)
x, y ≥ 0

Solve using Big-M Method.`,hint:"Convert to maximization, add surplus and artificial variables.",steps:["Step 1: Convert to maximization: Max Z' = -20x - 30y","Step 2: Add surplus and artificial variables","Step 3: Objective: Max Z' = -20x - 30y - M a₁ - M a₂","Step 4: Initial tableau with artificial variables","Step 5: Perform iterations to find optimal"],solution:"Optimal: x = 6, y = 0, Z = 120"},{id:6,title:"Problem 6: Transportation Problem",difficulty:"Advanced",problem:`Minimize cost:
Minimize Z = 8x + 10y
Subject to:
3x + 2y ≥ 30
2x + 5y = 40
x, y ≥ 0

Solve using Big-M Method.`,hint:"Use artificial variable for equality constraint and surplus+artificial for ≥.",steps:["Step 1: Convert to maximization: Max Z' = -8x - 10y","Step 2: Add surplus s₁, artificial a₁, a₂","Step 3: Objective: Max Z' = -8x - 10y - M a₁ - M a₂","Step 4: Initial tableau with artificial variables","Step 5: Perform iterations until artificials leave"],solution:"Optimal: x = 10, y = 4, Z = 120"}],y={sections:[{title:"Simplex Method",formulas:[{name:"Standard Form",formula:"Max Z = c₁x + c₂y + 0s₁ + 0s₂"},{name:"Entering Variable",formula:"Most negative Z coefficient (max)"},{name:"Leaving Variable",formula:"Min ratio: RHS / coefficient"},{name:"Pivot Operation",formula:"Row = Row ÷ pivot"},{name:"Optimality Condition",formula:"All Z coefficients ≥ 0 (max)"}]},{title:"Big-M Method",formulas:[{name:"Surplus Variable",formula:"a₁x + a₂y - s = b (s ≥ 0)"},{name:"Artificial Variable",formula:"a₁x + a₂y + a = b (a ≥ 0)"},{name:"Big-M Penalty (Min)",formula:"Min Z = c₁x + c₂y + M a"},{name:"Big-M Penalty (Max)",formula:"Max Z = c₁x + c₂y - M a"},{name:"Feasibility Check",formula:"If a > 0 at optimal → infeasible"}]},{title:"Tableau Structure",formulas:[{name:"Basic Variables",formula:"B = [slack, artificial]"},{name:"Z Row",formula:"Z - c₁x - c₂y - ... = 0"},{name:"RHS",formula:"Right-hand side values"}]},{title:"Optimality Conditions",formulas:[{name:"Maximization",formula:"All Z coefficients ≥ 0"},{name:"Minimization",formula:"All Z coefficients ≤ 0"}]}]};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Numerical Problems"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Practice your Simplex and Big-M skills with these numerical problems. Each problem includes detailed step-by-step solutions to help you learn and verify your work."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:b.map(i=>e.jsx("button",{onClick:()=>g(i.id),className:c("px-6 py-2 rounded-lg font-medium transition-all duration-300",n===i.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:i.label},i.id))}),e.jsxs("div",{className:"space-y-8",children:[n==="problems"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:r.map(i=>e.jsxs("div",{onClick:()=>{u(i.id-1),m(!1),h(!1),x(0)},className:c("bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02]",t===i.id-1?"border-2 border-indigo-500":""),children:[e.jsxs("div",{className:"flex justify-between items-start mb-2",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 text-sm",children:i.title}),e.jsx("span",{className:c("text-xs px-2 py-1 rounded-full",i.difficulty==="Basic"?"bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400":i.difficulty==="Intermediate"?"bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400":"bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"),children:i.difficulty})]}),e.jsx("pre",{className:"text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap line-clamp-3",children:i.problem}),e.jsx("div",{className:"mt-2",children:e.jsxs("span",{className:"text-xs px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded",children:[i.steps.length," steps"]})})]},`prob-${i.id}`))}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:r[t]?.title}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:r[t]?.problem})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Steps"}),e.jsx("ol",{className:"list-decimal list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:r[t]?.steps.map((i,d)=>e.jsx("li",{children:i},`step-${d}`))})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{onClick:()=>{h(!o),l&&m(!1)},className:"px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-all duration-300",children:o?"Hide Hint":"Show Hint"}),e.jsx("button",{onClick:()=>{m(!l),o&&h(!1)},className:"px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-300",children:l?"Hide Solution":"Show Solution"})]}),o&&r[t]?.hint&&e.jsx("div",{className:"mt-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",r[t].hint]})}),l&&r[t]?.solution&&e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 font-mono",children:r[t].solution}),e.jsx("div",{className:"mt-2 p-2 bg-green-100 dark:bg-green-900/30 rounded",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Key Insight:"}),t===0&&" The optimal solution balances the two constraints.",t===1&&" Big-M method successfully drove artificial variables to zero.",t===2&&" Mixed constraints require careful handling of different variable types.",t===3&&" Labor is the binding constraint in this production problem.",t===4&&" Protein requirement is exactly met at the optimal solution.",t===5&&" Equality constraints require artificial variables in Big-M."]})})]})]})]})]}),n==="solutions"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Complete Solutions"}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mb-6",children:"Select a problem above to view its complete step-by-step solution."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:r.map(i=>e.jsxs("div",{onClick:()=>{u(i.id-1),g("problems"),m(!0),h(!1)},className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200",children:i.title}),e.jsxs("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:[i.difficulty," • ",i.steps.length," steps"]}),e.jsx("div",{className:"mt-2 text-xs text-indigo-600 dark:text-indigo-400",children:"Click to view solution"})]},`sol-${i.id}`))})]})}),n==="formulas"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Formula Reference"}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mb-6",children:"Quick reference for all formulas needed in Simplex and Big-M Methods."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:y.sections.map((i,d)=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-indigo-600 dark:text-indigo-400 mb-3",children:i.title}),e.jsx("div",{className:"space-y-2",children:i.formulas.map((s,p)=>e.jsxs("div",{className:"border-b border-gray-200 dark:border-gray-600 last:border-0 pb-2 last:pb-0",children:[e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400",children:s.name}),e.jsx("p",{className:"text-sm font-mono text-gray-800 dark:text-gray-200",children:s.formula})]},`formula-${p}`))})]},`section-${d}`))})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Quick Problem-Solving Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Simplex Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Add slack variables for ≤"}),e.jsx("li",{children:"Form initial tableau"}),e.jsx("li",{children:"Find entering variable (most negative Z)"}),e.jsx("li",{children:"Find leaving variable (ratio test)"}),e.jsx("li",{children:"Perform pivot operation"}),e.jsx("li",{children:"Check optimality (all Z ≥ 0)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Big-M Method"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Add surplus for ≥"}),e.jsx("li",{children:"Add artificial for ≥ and ="}),e.jsx("li",{children:"Apply Big-M penalty"}),e.jsx("li",{children:"Form initial tableau"}),e.jsx("li",{children:"Perform iterations"}),e.jsx("li",{children:"Check artificials are zero"})]})]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(v,{title:"Numerical Problems FAQs",questions:E})}),e.jsx("div",{className:"mt-8",children:e.jsx(M,{content:P,title:"Numerical Problems - Simplex and Big-M",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic12_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(j,{note:"Numerical problems are the best way to build proficiency in the Simplex and Big-M Methods. I tell my students that each problem is like a puzzle - you need to follow the steps carefully and check your work at each stage. The key is to be systematic: identify the problem type, choose the right method, add variables correctly, and perform the iterations with precision. Practice makes perfect, and with enough practice, these methods become second nature."})})]})})},Q=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),F=[{question:"What is the purpose of short questions in Simplex learning?",shortAnswer:"Short questions help with quick revision, self-assessment, and reinforcing key concepts.",explanation:"Short questions test understanding of core concepts in a quick, efficient format. They help identify knowledge gaps and build confidence.",hint:"Quick revision and testing.",level:"basic",codeExample:"Question → Answer → Learn"},{question:"How many short questions are included in this topic?",shortAnswer:"30 short questions covering 7 categories.",explanation:"The questions cover Simplex Method, Standard Form, Big-M Method, Tableau Operations, Optimality, Special Cases, and Practical Applications.",hint:"30 questions, 7 categories.",level:"basic",codeExample:"30 questions across 7 categories"},{question:"What are the different difficulty levels of short questions?",shortAnswer:"Questions are categorized as Basic, Intermediate, and Advanced.",explanation:"Basic questions test fundamental concepts. Intermediate questions require deeper understanding. Advanced questions test complex concepts and applications.",hint:"Basic, Intermediate, Advanced.",level:"basic",codeExample:"Basic → Intermediate → Advanced"},{question:"How should I use the short questions for study?",shortAnswer:"Review questions regularly, test yourself without looking at answers, and identify areas needing more study.",explanation:"Regular self-testing improves retention. Focus on questions you get wrong or struggle with.",hint:"Regular self-testing.",level:"basic",codeExample:"Review → Test → Learn → Repeat"},{question:"What is the best way to review short questions?",shortAnswer:"Try to answer the question before revealing the answer. This active recall strengthens memory.",explanation:"Active recall is more effective than passive reading. Always attempt to answer first, then check the answer.",hint:"Try first, then check.",level:"basic",codeExample:"Recall → Check → Learn"},{question:"What categories of questions are covered?",shortAnswer:"Simplex Method, Standard Form, Big-M Method, Tableau Operations, Optimality, Special Cases, and Practical Applications.",explanation:"Each category focuses on a different aspect of the Simplex and Big-M Methods.",hint:"7 categories total.",level:"basic",codeExample:"Simplex, Standard Form, Big-M, Tableau, Optimality, Special Cases, Applications"},{question:"How can I use the search feature effectively?",shortAnswer:"Search for keywords in questions or answers to find specific topics you want to review.",explanation:"Use the search box to filter questions by keywords. This helps you focus on areas where you need more practice.",hint:"Search by keyword.",level:"basic",codeExample:"Search 'pivot' to find questions about pivoting"},{question:"Why is active recall important for learning?",shortAnswer:"Active recall strengthens neural connections and improves long-term retention.",explanation:"When you try to recall information from memory, you strengthen the neural pathways, making it easier to remember in the future.",hint:"Strengthens memory.",level:"intermediate",codeExample:"Try to answer before revealing the answer"}],H=`TOPIC 13: SHORT QUESTIONS - SIMPLEX & BIG-M METHOD\r
===================================================\r
\r
INTRODUCTION\r
------------\r
Short questions are an effective tool for quick revision and \r
self-assessment. This topic provides 30 short questions covering \r
all key concepts of the Simplex Method and Big-M Method.\r
\r
QUESTION CATEGORIES\r
-------------------\r
1. Simplex Method (5 questions)\r
2. Standard Form (4 questions)\r
3. Big-M Method (5 questions)\r
4. Tableau Operations (5 questions)\r
5. Optimality (3 questions)\r
6. Special Cases (4 questions)\r
7. Practical Applications (4 questions)\r
\r
DIFFICULTY LEVELS\r
-----------------\r
• Basic: Foundational concepts\r
• Intermediate: Deeper understanding\r
• Advanced: Complex applications\r
\r
KEY CONCEPTS\r
------------\r
Simplex Method:\r
- Basic feasible solution\r
- Basic and non-basic variables\r
- Entering and leaving variables\r
- Pivot operations\r
- Optimality conditions\r
\r
Standard Form:\r
- Maximization objective\r
- Equality constraints\r
- Non-negative variables\r
- Slack variables (≤)\r
- Surplus variables (≥)\r
- Artificial variables (≥ and =)\r
\r
Big-M Method:\r
- Artificial variables\r
- Big-M penalty\r
- M must be very large\r
- Artificials must go to zero\r
- Infeasibility detection\r
\r
Tableau Operations:\r
- Entering variable (most negative Z for max)\r
- Leaving variable (minimum ratio test)\r
- Pivot element\r
- Row operations\r
- Basic variable update\r
\r
Optimality:\r
- Max: all Z ≥ 0\r
- Min: all Z ≤ 0\r
- Zero coefficients → multiple optima\r
- Negative coefficients → continue\r
\r
Special Cases:\r
- Unbounded solution\r
- Infeasible solution\r
- Degenerate solution\r
- Cycling (and Bland's rule)\r
\r
COMMON MISTAKES\r
---------------\r
• Using wrong method for constraint types\r
• Forgetting artificial variables\r
• Incorrect Big-M penalties\r
• Not checking artificials at optimality\r
• Arithmetic errors in row operations\r
• Confusing max and min optimality\r
\r
STUDY TIPS\r
----------\r
1. Review questions regularly\r
2. Test yourself without answers first\r
3. Focus on weak areas\r
4. Use categories for targeted study\r
5. Practice active recall\r
\r
TEACHER'S NOTE\r
--------------\r
Short questions are excellent for quick revision. I recommend using \r
them as warm-up exercises or for spaced repetition practice. The act \r
of recalling and articulating answers strengthens memory and reveals \r
areas needing more study."`,R=()=>{const[n,g]=a.useState("questions"),[t,u]=a.useState("All"),[l,m]=a.useState(null),[o,h]=a.useState(""),f=[{id:"questions",label:"Short Questions"},{id:"categories",label:"Categories"},{id:"quickref",label:"Quick Reference"}],x=[{id:1,category:"Simplex Method",question:"What is the Simplex Method?",answer:"The Simplex Method is an algebraic algorithm for solving linear programming problems by moving from one corner point to another, improving the objective value at each step until optimality is reached.",difficulty:"Basic"},{id:2,category:"Simplex Method",question:"What are the steps of the Simplex Method?",answer:"1) Convert to standard form, 2) Form initial tableau, 3) Find entering variable (most negative Z coefficient), 4) Find leaving variable (ratio test), 5) Pivot, 6) Check optimality, 7) Repeat until optimal.",difficulty:"Intermediate"},{id:3,category:"Simplex Method",question:"What is a basic feasible solution?",answer:"A basic feasible solution is a solution where the number of non-zero variables equals the number of constraints, and all variables satisfy the non-negativity constraints.",difficulty:"Intermediate"},{id:4,category:"Simplex Method",question:"What is a basic variable?",answer:"A basic variable is a variable that has a value in the current basic feasible solution. In the simplex tableau, basic variables form an identity matrix.",difficulty:"Intermediate"},{id:5,category:"Simplex Method",question:"What is a non-basic variable?",answer:"A non-basic variable is a variable that is set to zero in the current basic feasible solution. It can enter the basis to improve the objective value.",difficulty:"Intermediate"},{id:6,category:"Standard Form",question:"What are the requirements for standard form?",answer:"1) Maximization objective, 2) All constraints as equalities, 3) All variables ≥ 0, 4) Right-hand side ≥ 0.",difficulty:"Basic"},{id:7,category:"Standard Form",question:"What is a slack variable?",answer:"A slack variable is a non-negative variable added to a ≤ constraint to convert it to an equality. It represents unused resources.",difficulty:"Basic"},{id:8,category:"Standard Form",question:"What is a surplus variable?",answer:"A surplus variable is a non-negative variable subtracted from a ≥ constraint to convert it to an equality. It represents excess over requirements.",difficulty:"Basic"},{id:9,category:"Standard Form",question:"What is an artificial variable?",answer:"An artificial variable is a temporary variable added to ≥ and = constraints to create an initial basic feasible solution. It must be driven to zero.",difficulty:"Intermediate"},{id:10,category:"Big-M Method",question:"What is the Big-M Method?",answer:"The Big-M Method is a variant of the Simplex Method that handles ≥ and = constraints by adding artificial variables with a large penalty M in the objective function.",difficulty:"Intermediate"},{id:11,category:"Big-M Method",question:"What is the role of M in the Big-M Method?",answer:"M is a very large penalty that forces artificial variables to zero in the optimal solution. It must be larger than any other coefficient in the problem.",difficulty:"Advanced"},{id:12,category:"Big-M Method",question:"What happens if an artificial variable remains in the optimal solution?",answer:"If any artificial variable has a positive value at optimality, the original problem is infeasible (no feasible solution exists).",difficulty:"Advanced"},{id:13,category:"Big-M Method",question:"How do you penalize artificial variables in minimization?",answer:"Add M × artificial variable to the objective function (Min Z = c₁x + c₂y + M a₁ + M a₂).",difficulty:"Intermediate"},{id:14,category:"Big-M Method",question:"How do you penalize artificial variables in maximization?",answer:"Subtract M × artificial variable from the objective function (Max Z = c₁x + c₂y - M a₁ - M a₂).",difficulty:"Intermediate"},{id:15,category:"Tableau Operations",question:"What is the pivot element?",answer:"The pivot element is the element at the intersection of the entering column and leaving row. It must be positive and is used to transform the tableau.",difficulty:"Intermediate"},{id:16,category:"Tableau Operations",question:"How do you find the entering variable?",answer:"For maximization, find the most negative coefficient in the Z row. For minimization, find the most positive coefficient in the Z row.",difficulty:"Intermediate"},{id:17,category:"Tableau Operations",question:"How do you find the leaving variable?",answer:"Use the minimum ratio test: divide RHS by the coefficient in the entering column for each row, and choose the row with the smallest positive ratio.",difficulty:"Intermediate"},{id:18,category:"Tableau Operations",question:"What is the ratio test?",answer:"The ratio test determines which variable leaves the basis. For each row, compute RHS/coefficient in the entering column, and choose the smallest positive ratio.",difficulty:"Intermediate"},{id:19,category:"Tableau Operations",question:"What happens if all coefficients in the entering column are negative?",answer:"The problem is unbounded (no finite optimal solution exists).",difficulty:"Advanced"},{id:20,category:"Optimality",question:"What is the optimality condition for maximization?",answer:"All coefficients in the Z row must be ≥ 0. If any coefficient is negative, the solution can still be improved.",difficulty:"Basic"},{id:21,category:"Optimality",question:"What is the optimality condition for minimization?",answer:"All coefficients in the Z row must be ≤ 0. If any coefficient is positive, the solution can still be improved.",difficulty:"Basic"},{id:22,category:"Optimality",question:"What does a zero coefficient in the Z row indicate?",answer:"A zero coefficient indicates that the corresponding variable does not affect the objective value. This can indicate multiple optimal solutions.",difficulty:"Advanced"},{id:23,category:"Special Cases",question:"What is an unbounded solution?",answer:"An unbounded solution occurs when the objective function can improve indefinitely without bound because the feasible region extends to infinity in the direction of optimization.",difficulty:"Advanced"},{id:24,category:"Special Cases",question:"What is an infeasible solution?",answer:"An infeasible solution occurs when no point satisfies all constraints simultaneously. The feasible region is empty.",difficulty:"Advanced"},{id:25,category:"Special Cases",question:"What is a degenerate solution?",answer:"A degenerate solution occurs when a basic variable has value zero at the optimal solution. This can cause cycling in the Simplex Method.",difficulty:"Advanced"},{id:26,category:"Special Cases",question:"What causes cycling in the Simplex Method?",answer:"Cycling can occur in degenerate problems when the Simplex Method revisits the same basis without improving the objective value. Bland's rule prevents cycling.",difficulty:"Advanced"},{id:27,category:"Practical Applications",question:"What industries use the Simplex Method?",answer:"The Simplex Method is used in manufacturing, logistics, finance, energy, healthcare, transportation, and many other industries for optimization.",difficulty:"Basic"},{id:28,category:"Practical Applications",question:"How does the Simplex Method help in decision-making?",answer:"The Simplex Method provides optimal solutions for resource allocation, production planning, investment decisions, and helps managers make data-driven decisions.",difficulty:"Intermediate"},{id:29,category:"Practical Applications",question:"What is the difference between Simplex and Big-M in practice?",answer:"Simplex is used when all constraints are ≤; Big-M is used when there are ≥ or = constraints. Simplex is simpler and faster when applicable.",difficulty:"Intermediate"},{id:30,category:"Practical Applications",question:"Why is the Simplex Method important in optimization?",answer:"The Simplex Method is the foundation of linear programming optimization. It efficiently solves large-scale problems and is widely used in industry and government.",difficulty:"Basic"}],b=["All","Simplex Method","Standard Form","Big-M Method","Tableau Operations","Optimality","Special Cases","Practical Applications"],r=x.filter(i=>(t==="All"||i.category===t)&&(i.question.toLowerCase().includes(o.toLowerCase())||i.answer.toLowerCase().includes(o.toLowerCase()))),y=i=>{m(l===i?null:i)};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Short Questions - Simplex & Big-M Method"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Test your knowledge with these short questions covering all key concepts of the Simplex Method and Big-M Method. Perfect for quick revision and self-assessment."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:f.map(i=>e.jsx("button",{onClick:()=>g(i.id),className:c("px-6 py-2 rounded-lg font-medium transition-all duration-300",n===i.id?"bg-cyan-600 text-white shadow-lg shadow-cyan-200 dark:shadow-cyan-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:i.label},i.id))}),e.jsxs("div",{className:"space-y-8",children:[n==="questions"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex flex-wrap gap-4 items-center justify-between",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:b.map(i=>e.jsx("button",{onClick:()=>u(i),className:c("px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",t===i?"bg-cyan-600 text-white":"bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"),children:i},`cat-${i}`))}),e.jsxs("div",{className:"relative",children:[e.jsx("input",{type:"text",placeholder:"Search questions...",value:o,onChange:i=>h(i.target.value),className:"px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 w-48 md:w-64"}),e.jsx("span",{className:"absolute right-3 top-2.5 text-gray-400",children:"🔍"})]})]}),e.jsxs("div",{className:"text-sm text-gray-500 dark:text-gray-400",children:["Showing ",r.length," of ",x.length," questions"]}),e.jsx("div",{className:"space-y-3",children:r.map(i=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg",children:[e.jsx("div",{onClick:()=>y(i.id),className:"p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-all duration-300",children:e.jsxs("div",{className:"flex justify-between items-start gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("span",{className:"text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400",children:i.category}),e.jsx("span",{className:c("text-xs px-2 py-0.5 rounded-full",i.difficulty==="Basic"?"bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400":i.difficulty==="Intermediate"?"bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400":"bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"),children:i.difficulty})]}),e.jsxs("h4",{className:"text-sm font-medium text-gray-800 dark:text-gray-200",children:[i.id,". ",i.question]})]}),e.jsx("span",{className:"text-cyan-500 text-sm font-medium flex-shrink-0",children:l===i.id?"▼":"▶"})]})}),l===i.id&&e.jsx("div",{className:"px-4 pb-4 pt-0 border-t border-gray-100 dark:border-gray-700",children:e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-3 mt-3 border-l-4 border-green-500",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold text-green-700 dark:text-green-400",children:"Answer:"})," ",i.answer]})})})]},i.id))}),r.length===0&&e.jsx("div",{className:"text-center py-8 text-gray-600 dark:text-gray-400",children:"No questions found matching your search. Try different keywords or categories."})]}),n==="categories"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Question Categories"}),e.jsx("p",{className:"text-center text-gray-600 dark:text-gray-400 mb-6",children:"Browse questions by category. Each category focuses on a specific aspect of the Simplex and Big-M Methods."}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:b.filter(i=>i!=="All").map(i=>{const d=x.filter(s=>s.category===i).length;return e.jsxs("div",{onClick:()=>{u(i),g("questions")},className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("h4",{className:"font-semibold text-cyan-700 dark:text-cyan-400",children:i}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:[d," questions"]}),e.jsx("div",{className:"mt-2 text-xs text-cyan-600 dark:text-cyan-400",children:"Click to view questions →"})]},`cat-card-${i}`)})}),e.jsxs("div",{className:"mt-6 grid grid-cols-2 md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 text-center",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600 dark:text-blue-400",children:x.length}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Total Questions"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-3 text-center",children:[e.jsx("div",{className:"text-2xl font-bold text-green-600 dark:text-green-400",children:x.filter(i=>i.difficulty==="Basic").length}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Basic Questions"})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 text-center",children:[e.jsx("div",{className:"text-2xl font-bold text-yellow-600 dark:text-yellow-400",children:x.filter(i=>i.difficulty==="Intermediate").length}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Intermediate Questions"})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-3 text-center",children:[e.jsx("div",{className:"text-2xl font-bold text-red-600 dark:text-red-400",children:x.filter(i=>i.difficulty==="Advanced").length}),e.jsx("div",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Advanced Questions"})]})]})]})}),n==="quickref"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Quick Reference: Simplex & Big-M Method"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-3",children:"📊 Simplex Method"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Used for:"})," All ≤ constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Variables:"})," Slack variables only"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Entering:"})," Most negative Z (max)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Leaving:"})," Minimum ratio test"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Optimality:"})," All Z ≥ 0 (max)"]})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-3",children:"🔴 Big-M Method"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Used for:"})," ≥ or = constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Variables:"})," Slack, surplus, artificial"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Penalty:"})," +M (min), -M (max)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Feasibility:"})," Artificials must be 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"If artificial > 0:"})," Infeasible"]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-3",children:"📐 Key Formulas"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300 font-mono",children:[e.jsx("li",{children:"Standard Form: Max Z = c₁x + c₂y + 0s"}),e.jsx("li",{children:"Slack: 2x + y ≤ 10 → 2x + y + s = 10"}),e.jsx("li",{children:"Surplus: x + y ≥ 6 → x + y - s = 6"}),e.jsx("li",{children:"Artificial: x + y ≥ 6 → x + y - s + a = 6"}),e.jsx("li",{children:"Big-M Min: Min Z = c₁x + c₂y + M a"}),e.jsx("li",{children:"Big-M Max: Max Z = c₁x + c₂y - M a"})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-3",children:"✅ Optimality Conditions"}),e.jsxs("ul",{className:"space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Maximization:"})," All Z ≥ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Minimization:"})," All Z ≤ 0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Zero coefficients:"})," Multiple optima"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Negative coefficients:"})," Continue iterations"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Artificial > 0:"})," Infeasible"]})]})]})]}),e.jsxs("div",{className:"mt-6 bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"⚠️ Common Mistakes to Avoid"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("div",{children:"• Using wrong method for constraint types"}),e.jsx("div",{children:"• Forgetting artificial variables in Big-M"}),e.jsx("div",{children:"• Incorrect Big-M penalties"}),e.jsx("div",{children:"• Not checking artificials at optimality"}),e.jsx("div",{children:"• Arithmetic errors in row operations"}),e.jsx("div",{children:"• Confusing max and min optimality conditions"})]})]}),e.jsxs("div",{className:"mt-6 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-4 border-l-4 border-cyan-500",children:[e.jsx("h4",{className:"font-semibold text-cyan-700 dark:text-cyan-400 mb-2",children:"💡 Quick Tips"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("div",{children:"• ≤ constraints → Simplex"}),e.jsx("div",{children:"• ≥ or = → Big-M"}),e.jsx("div",{children:"• Check optimality after each iteration"}),e.jsx("div",{children:"• Artificials must go to zero"}),e.jsx("div",{children:"• Use exact fractions for accuracy"}),e.jsx("div",{children:"• Verify pivot column is identity"})]})]})]})})]}),e.jsx("div",{className:"mt-12",children:e.jsx(v,{title:"Simplex & Big-M Short Questions FAQs",questions:F})}),e.jsx("div",{className:"mt-8",children:e.jsx(M,{content:H,title:"Short Questions - Simplex & Big-M Method",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic13_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(j,{note:"Short questions are an excellent tool for quick revision and self-assessment. I encourage students to use these questions to test their understanding of key concepts in the Simplex and Big-M Methods. The act of recalling and articulating answers strengthens memory and reveals areas needing more study. I recommend going through these questions regularly - a few minutes each day can significantly improve retention and understanding of the material."})})]})})},V=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{U as T,D as a,Q as b,V as c};
