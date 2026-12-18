import{b as l,j as e,a9 as v}from"./vendor-react-core-ChRuzK86.js";import{F as A,P,T as I}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const L=[{question:"What is the graphical solution procedure in LP?",shortAnswer:"A systematic method for solving two-variable LP problems by graphing constraints and evaluating corner points.",explanation:"The graphical procedure involves identifying the feasible region from constraints, finding corner points, evaluating the objective function at each corner, and selecting the optimal solution.",hint:"A step-by-step visual method for solving LP.",level:"basic",codeExample:"Step 1: Graph constraints → Step 2: Find feasible region → Step 3: Evaluate corners → Step 4: Select optimal"},{question:"What are the steps in the graphical solution procedure?",shortAnswer:"Understand problem, define variables, formulate objective, formulate constraints, graph, find corners, evaluate, select optimal, interpret.",explanation:"The procedure has 9 steps: 1) Understand the problem, 2) Define variables, 3) Formulate objective, 4) Formulate constraints, 5) Graph constraints, 6) Find corner points, 7) Evaluate objective, 8) Select optimal, 9) Interpret results.",hint:"9 steps from understanding to interpretation.",level:"basic",codeExample:"Step 1-9: Understand → Define → Objective → Constraints → Graph → Corners → Evaluate → Select → Interpret"},{question:"Why is the feasible region important?",shortAnswer:"The feasible region contains all possible solutions that satisfy all constraints.",explanation:"Only points within the feasible region are valid solutions. The optimal solution will always be at a corner point of this region.",hint:"All valid solutions are in the feasible region.",level:"intermediate",codeExample:"Feasible region = intersection of all constraints"},{question:"Where does the optimal solution occur?",shortAnswer:"The optimal solution always occurs at a corner point of the feasible region.",explanation:"The Fundamental Theorem of LP states that if an optimal solution exists, there is an optimal solution at a corner point (vertex) of the feasible region.",hint:"Corner point of feasible region.",level:"intermediate",codeExample:"Evaluate Z at (0,0), (50,0), (40,60), (0,120)"},{question:"How do you graph a constraint?",shortAnswer:"Convert to equality, find intercepts, draw the line, test a point, and shade the feasible side.",explanation:"Step 1: Replace inequality with =. Step 2: Find x and y intercepts. Step 3: Draw the line. Step 4: Test a point. Step 5: Shade the feasible region.",hint:"Equality → intercepts → line → test → shade.",level:"intermediate",codeExample:"3x + 2y ≤ 240 → 3x + 2y = 240 → (80,0) and (0,120)"},{question:"What are corner points in graphical LP?",shortAnswer:"The vertices of the feasible region formed by intersecting constraint lines.",explanation:"Corner points are where constraint lines intersect. They are the only candidates for optimal solutions.",hint:"Vertices of the feasible region.",level:"intermediate",codeExample:"(0,0), (50,0), (40,60), (0,120) are corner points"},{question:"How do you find corner points?",shortAnswer:"Find intersections of constraint lines and identify where they form vertices of the feasible region.",explanation:"Solve pairs of constraint equations to find intersection points. Check that each point satisfies all constraints.",hint:"Solve constraint pairs.",level:"intermediate",codeExample:"Solve 3x + 2y = 240 and 4x + y = 200 → (40,60)"},{question:"How do you evaluate the objective function?",shortAnswer:"Substitute each corner point into the objective function and calculate Z.",explanation:"For each corner point (x, y), calculate Z = c₁x + c₂y. Compare values to find max (or min).",hint:"Calculate Z at each corner.",level:"intermediate",codeExample:"Z(40,60) = 500(40) + 700(60) = 62,000"},{question:"What is the difference between maximization and minimization in graphical LP?",shortAnswer:"Maximization finds the highest Z value; minimization finds the lowest Z value at corner points.",explanation:"For maximization, choose the corner point with the largest objective value. For minimization, choose the smallest.",hint:"Max = highest, Min = lowest.",level:"basic",codeExample:"Max: choose largest Z, Min: choose smallest Z"},{question:"Why is it important to verify the optimal solution?",shortAnswer:"To ensure the solution satisfies all constraints and is truly optimal.",explanation:"Verification catches errors from incorrect graphing or calculation. Always substitute the optimal point back into all constraints.",hint:"Check constraints and optimality.",level:"intermediate",codeExample:"Check 3(40)+2(40)=200 ≤ 240, 4(40)+40=200 ≤ 200"},{question:"What are non-negativity constraints?",shortAnswer:"Constraints that require variables to be non-negative (x ≥ 0, y ≥ 0).",explanation:"Real-world quantities cannot be negative. These constraints restrict the feasible region to the first quadrant.",hint:"Variables must be ≥ 0.",level:"basic",codeExample:"x ≥ 0, y ≥ 0"},{question:"What is the objective function line?",shortAnswer:"A line representing all points with the same objective value.",explanation:"The objective function line Z = c₁x + c₂y can be drawn for different Z values. Moving it parallel helps identify the optimal corner point.",hint:"Line of constant Z value.",level:"intermediate",codeExample:"Z = 500x + 700y: different parallel lines for different Z values"},{question:"What does it mean if the objective function is parallel to a constraint?",shortAnswer:"It may indicate multiple optimal solutions.",explanation:"When the objective function has the same slope as a binding constraint, any point along that constraint edge gives the same optimal value.",hint:"Parallel lines = multiple optima.",level:"advanced",codeExample:"Objective slope = constraint slope → multiple optimal solutions"},{question:"What is the role of intercepts in graphing?",shortAnswer:"Intercepts provide two points to draw the constraint line accurately.",explanation:"The x-intercept (where y=0) and y-intercept (where x=0) are easy to find and give two points that define the line.",hint:"Two points define a line.",level:"basic",codeExample:"(80,0) and (0,120) define 3x + 2y = 240"},{question:"How do you determine which side of a constraint line to shade?",shortAnswer:"Test a point not on the line (usually the origin) to determine the feasible side.",explanation:"If the test point satisfies the inequality, shade the side containing it. If not, shade the opposite side.",hint:"Test a point, shade accordingly.",level:"intermediate",codeExample:"Test (0,0): 0 ≤ 240 → true, shade side with origin"},{question:"What is a binding constraint?",shortAnswer:"A constraint that is satisfied as an equality at the optimal solution (slack = 0).",explanation:"Binding constraints are fully utilized and limit the optimal solution. They represent bottlenecks.",hint:"Slack = 0, fully utilized.",level:"intermediate",codeExample:"Labor: 3(40)+2(40)=200 < 240 (not binding), Machine: 4(40)+40=200 = 200 (binding)"},{question:"What is slack in LP?",shortAnswer:"The amount of a resource that remains unused at the optimal solution.",explanation:"Slack = RHS - LHS. Positive slack means unused capacity. Zero slack means fully utilized.",hint:"Unused resource capacity.",level:"intermediate",codeExample:"Labor: 240 - 200 = 40 hours slack"},{question:"What is the Fundamental Theorem of LP?",shortAnswer:"If an optimal solution exists, there is an optimal solution at a corner point of the feasible region.",explanation:"This theorem justifies checking only corner points, not all points in the feasible region.",hint:"Optimal at corner point.",level:"advanced",codeExample:"Check only corner points for optimal solution"},{question:"Why is the graphical method limited to two variables?",shortAnswer:"Graphs can only visualize two dimensions (x and y axes).",explanation:"With three or more variables, we need higher-dimensional visualization or algebraic methods like the simplex method.",hint:"Only 2D graphs possible.",level:"intermediate",codeExample:"2 variables → graphical, 3+ variables → simplex"},{question:"What is the first step in solving an LP problem graphically?",shortAnswer:"Understand the problem and identify what needs to be optimized.",explanation:"Before any math, read carefully to understand the context, variables, objective, and constraints.",hint:"Read and understand first.",level:"basic",codeExample:"Identify: variables, objective, constraints"}],q=`TOPIC 0: GRAPHICAL SOLUTION PROCEDURE\r
=====================================\r
\r
INTRODUCTION\r
------------\r
The graphical solution procedure is a systematic method for solving \r
linear programming problems with two variables. It provides a visual \r
understanding of LP and serves as the foundation for more advanced \r
solution methods.\r
\r
THE 9-STEP PROCEDURE\r
--------------------\r
\r
STEP 1: UNDERSTAND THE PROBLEM\r
-------------------------------\r
- Read the problem carefully\r
- Identify what needs to be optimized\r
- List all resources and limitations\r
\r
STEP 2: DEFINE DECISION VARIABLES\r
---------------------------------\r
- Choose variables for decisions\r
- Use clear notation (x, y)\r
- Include non-negativity constraints\r
\r
STEP 3: FORMULATE OBJECTIVE FUNCTION\r
------------------------------------\r
- Identify contribution per unit\r
- Write as Z = c₁x + c₂y\r
- State maximize or minimize\r
\r
STEP 4: FORMULATE CONSTRAINTS\r
-----------------------------\r
- List all resource constraints\r
- Write as linear inequalities\r
- Include non-negativity\r
\r
STEP 5: GRAPH THE CONSTRAINTS\r
-----------------------------\r
- Convert inequalities to equalities\r
- Find x and y intercepts\r
- Draw lines and shade feasible region\r
\r
STEP 6: IDENTIFY CORNER POINTS\r
------------------------------\r
- Find intersections of constraint lines\r
- Include intersections with axes\r
- List all corner points\r
\r
STEP 7: EVALUATE OBJECTIVE FUNCTION\r
-----------------------------------\r
- Substitute each corner point\r
- Calculate Z for each point\r
- Compare values\r
\r
STEP 8: SELECT OPTIMAL SOLUTION\r
-------------------------------\r
- Choose best Z value (max or min)\r
- State optimal variable values\r
- Calculate optimal Z\r
\r
STEP 9: INTERPRET RESULTS\r
-------------------------\r
- State solution in business terms\r
- Check resource utilization\r
- Identify slack resources\r
\r
KEY FORMULAS\r
------------\r
Objective: Z = c₁x + c₂y\r
Constraint: a₁x + a₂y ≤ b (or ≥, =)\r
x-intercept: x = b/a₁ (when y = 0)\r
y-intercept: y = b/a₂ (when x = 0)\r
Slack: Slack = b - (a₁x* + a₂y*)\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting non-negativity constraints\r
2. Incorrectly shading feasible region\r
3. Missing corner points\r
4. Not verifying optimal solution\r
\r
BEST PRACTICES\r
--------------\r
1. Follow steps in order\r
2. Use graph paper for accuracy\r
3. Double-check all calculations\r
4. Verify final solution\r
5. Interpret results in context\r
\r
TEACHER'S NOTE\r
--------------\r
The graphical procedure is the foundation of LP. Mastering this \r
procedure builds intuition for more advanced topics. Practice \r
with different problems to make the procedure second nature."\r
`,M=()=>{const[c,N]=l.useState("concept"),[a,k]=l.useState(0),[b,E]=l.useState({}),[y,w]=l.useState(null),[j,S]=l.useState(null),C=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],g=[{step:1,title:"Understand the Problem",description:"Read the problem carefully. Identify what needs to be optimized (maximized or minimized) and what resources are limited.",keyActions:["Identify the decision variables (what you are trying to decide)","Determine the objective (what you want to maximize or minimize)","List all constraints (limitations on the decision variables)"],icon:"📖",example:"A factory produces chairs (x) and tables (y). Profit is ₹500 per chair and ₹700 per table. Resources: 240 labor hours, 200 machine hours."},{step:2,title:"Define Decision Variables",description:"Clearly define the variables that represent the decisions you need to make. Use meaningful variable names.",keyActions:["Choose variables that represent quantities to be decided","Use clear notation (x₁, x₂ or x, y)","State the units of measurement","Include non-negativity constraints"],icon:"✏️",example:`Let x = number of chairs produced per day
Let y = number of tables produced per day
x ≥ 0, y ≥ 0`},{step:3,title:"Formulate the Objective Function",description:"Write the mathematical expression for what you want to optimize (maximize profit or minimize cost).",keyActions:["Identify contribution per unit of each variable","Write as Z = c₁x₁ + c₂x₂ + ...","State whether to maximize or minimize"],icon:"🎯",example:"Maximize Z = 500x + 700y (Profit in ₹)"},{step:4,title:"Identify and Formulate Constraints",description:"Write mathematical expressions for all limitations on the decision variables.",keyActions:["List all resource constraints","Write each as linear inequality","Include non-negativity constraints"],icon:"📋",example:`Labor: 3x + 2y ≤ 240 (hours)
Machine: 4x + y ≤ 200 (hours)
x, y ≥ 0`},{step:5,title:"Graph the Constraints",description:"Plot each constraint on a coordinate plane. Find the feasible region where all constraints overlap.",keyActions:["Convert each inequality to equality for graphing","Find x and y intercepts for each line","Determine which side of each line is feasible","Shade the feasible region"],icon:"📐",example:`Plot 3x + 2y = 240 and 4x + y = 200
Find intercepts and shade feasible region`},{step:6,title:"Identify Corner Points",description:"Find all corner points (vertices) of the feasible region where the optimal solution will occur.",keyActions:["Find intersections of constraint lines","Include intersection with axes","List all corner points"],icon:"📍",example:"Corner points: (0,0), (50,0), (40,60), (0,120)"},{step:7,title:"Evaluate the Objective Function",description:"Calculate the objective function value at each corner point to find the optimal solution.",keyActions:["Substitute each corner point into Z equation","Calculate Z for each point","Compare values to find max or min"],icon:"📊",example:`Z(0,0) = 0
Z(50,0) = 25,000
Z(40,60) = 62,000 ← Maximum
Z(0,120) = 84,000 (but infeasible)`},{step:8,title:"Select the Optimal Solution",description:"Choose the corner point that gives the best objective value (maximum for maximization, minimum for minimization).",keyActions:["Identify the optimal corner point","State the optimal variable values","Calculate the optimal objective value","Verify constraints are satisfied"],icon:"🏆",example:`Optimal solution: x = 40 chairs, y = 60 tables
Maximum profit = ₹62,000`},{step:9,title:"Interpret and Validate Results",description:"Translate the mathematical solution back into the original problem context and verify it makes sense.",keyActions:["State solution in business terms","Check resource utilization","Identify slack resources","Consider sensitivity"],icon:"💡",example:"Produce 40 chairs and 60 tables. Labor: 3(40)+2(60)=240 (fully used), Machine: 4(40)+60=220 (20 hours slack)"}],u={title:"Complete Example: Furniture Factory",problem:"A furniture factory produces chairs and tables. Each chair gives a profit of ₹500 and each table gives ₹700. The factory has 240 labor hours and 200 machine hours available per day. A chair requires 3 labor hours and 4 machine hours. A table requires 2 labor hours and 1 machine hour. How many chairs and tables should be produced to maximize profit?",variables:"x = number of chairs, y = number of tables",objective:"Maximize Z = 500x + 700y",constraints:["Labor: 3x + 2y ≤ 240","Machine: 4x + y ≤ 200","x ≥ 0, y ≥ 0"],cornerPoints:[{point:"(0, 0)",z:0,status:"Feasible"},{point:"(50, 0)",z:25e3,status:"Feasible"},{point:"(40, 60)",z:62e3,status:"Optimal"},{point:"(0, 120)",z:84e3,status:"Infeasible (violates machine constraint)"}],optimal:{point:"(40, 60)",variables:"x = 40 chairs, y = 60 tables",z:"₹62,000"},actualOptimal:{point:"(40, 40)",z:"500(40) + 700(40) = 20,000 + 28,000 = ₹48,000"}},t=[{id:1,title:"Bakery Production",problem:"A bakery produces cakes and pastries. Each cake requires 2 hours of labor and 3 units of flour. Each pastry requires 3 hours of labor and 2 units of flour. The bakery has 120 labor hours and 90 flour units available. Profit per cake is ₹40 and per pastry is ₹50.",hint:"Let x = cakes, y = pastries. Formulate the LP problem, graph it, and find the optimal solution.",solution:`Let x = cakes, y = pastries
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120
3x + 2y ≤ 90
x, y ≥ 0
Optimal: (18, 24) with Z = 1,920`},{id:2,title:"Investment Portfolio",problem:"An investor has ₹100,000 to invest in two stocks. Stock A returns 8% annually with risk factor 0.3. Stock B returns 6% annually with risk factor 0.2. The investor wants to maximize return while keeping total risk ≤ 25 and investing at least ₹30,000 in Stock A.",hint:"Let x = amount in A (₹000), y = amount in B (₹000). Formulate the LP problem and solve graphically.",solution:`Let x = amount in A (₹000), y = amount in B (₹000)
Maximize Z = 0.08x + 0.06y
Subject to:
x + y ≤ 100
0.3x + 0.2y ≤ 25
x ≥ 30
x, y ≥ 0
Optimal: (30, 80) with Z = 7.2 (₹7,200)`}],d=()=>{a<g.length-1&&k(a+1)},p=()=>{a>0&&k(a-1)};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Graphical Solution Procedure"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn the complete step-by-step procedure for solving linear programming problems graphically, from problem understanding to solution interpretation."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:C.map(n=>e.jsx("button",{onClick:()=>N(n.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",c===n.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:n.label},n.id))}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-8 transition-all duration-300 hover:shadow-lg",children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsxs("span",{className:"text-sm font-medium text-gray-700 dark:text-gray-300",children:["Step ",a+1," of ",g.length]}),e.jsx("div",{className:"flex gap-2",children:g.map((n,i)=>e.jsx("div",{className:v("w-3 h-3 rounded-full transition-all duration-300",i===a?"bg-blue-600 w-6":i<a?"bg-green-500":"bg-gray-300 dark:bg-gray-600")},`dot-${i}`))})]})}),e.jsxs("div",{className:"space-y-8",children:[c==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Graphical Solution Procedure?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The graphical solution procedure is a systematic method for solving linear programming problems with two variables. It involves graphing constraints, identifying the feasible region, and evaluating corner points to find the optimal solution. This procedure is the foundation for understanding LP and serves as a stepping stone to more complex solution methods like the simplex method."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Why It's Important"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Visualizes the solution process"}),e.jsx("li",{children:"Builds intuition for LP"}),e.jsx("li",{children:"Foundation for simplex method"}),e.jsx("li",{children:"Easy to understand and verify"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"When to Use It"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Two-variable LP problems"}),e.jsx("li",{children:"Teaching and learning LP"}),e.jsx("li",{children:"Quick verification of solutions"}),e.jsx("li",{children:"Understanding constraint interactions"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-2xl",children:g[a].icon}),e.jsx("div",{children:e.jsxs("h4",{className:"text-xl font-bold text-gray-800 dark:text-gray-200",children:["Step ",g[a].step,": ",g[a].title]})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500 mb-4",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Description"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:g[a].description})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h5",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Key Actions"}),e.jsx("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:g[a].keyActions.map((n,i)=>e.jsx("li",{children:n},`action-${i}`))})]})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500 mb-4",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Example"}),e.jsx("pre",{className:"text-xs font-mono bg-white dark:bg-gray-800 p-2 rounded text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:g[a].example})]}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 400 250",className:"w-full max-w-md h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"380",height:"230",rx:"10",fill:"white",stroke:"#e9ecef",strokeWidth:"1",className:"dark:fill-gray-800 dark:stroke-gray-600"}),e.jsxs("text",{x:"200",y:"40",textAnchor:"middle",fontSize:"14",fontWeight:"bold",fill:"#333",className:"dark:fill-gray-200",children:["Step ",a+1,": ",g[a].title]}),a===0&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"100",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Problem: Factory produces chairs & tables"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Resources: Labor (240 hrs), Machine (200 hrs)"}),e.jsx("text",{x:"200",y:"150",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Objective: Maximize profit"}),e.jsx("text",{x:"200",y:"175",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Decision: How many chairs and tables?"})]}),a===1&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"100",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"x = number of chairs"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"y = number of tables"}),e.jsx("text",{x:"200",y:"150",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"x ≥ 0, y ≥ 0"})]}),a===2&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"100",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Maximize Z = 500x + 700y"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Chair profit: ₹500"}),e.jsx("text",{x:"200",y:"150",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Table profit: ₹700"})]}),a===3&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"80",textAnchor:"middle",fontSize:"12",fill:"#666",className:"dark:fill-gray-400",children:"Constraints:"}),e.jsx("text",{x:"200",y:"105",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Labor: 3x + 2y ≤ 240"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Machine: 4x + y ≤ 200"}),e.jsx("text",{x:"200",y:"145",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"x ≥ 0, y ≥ 0"})]}),a===4&&e.jsxs("g",{children:[e.jsx("line",{x1:"50",y1:"200",x2:"350",y2:"200",stroke:"#333",strokeWidth:"1"}),e.jsx("line",{x1:"50",y1:"200",x2:"50",y2:"50",stroke:"#333",strokeWidth:"1"}),e.jsx("line",{x1:"50",y1:"150",x2:"350",y2:"50",stroke:"#FF6B6B",strokeWidth:"2"}),e.jsx("text",{x:"340",y:"45",fontSize:"10",fill:"#FF6B6B",children:"3x+2y=240"}),e.jsx("line",{x1:"50",y1:"180",x2:"350",y2:"80",stroke:"#4ECDC4",strokeWidth:"2"}),e.jsx("text",{x:"340",y:"75",fontSize:"10",fill:"#4ECDC4",children:"4x+y=200"}),e.jsx("polygon",{points:"50,200 50,150 200,100 350,80 350,200",fill:"rgba(78, 205, 196, 0.2)",stroke:"none"}),e.jsx("text",{x:"200",y:"130",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Feasible Region"})]}),a===5&&e.jsxs("g",{children:[e.jsx("circle",{cx:"50",cy:"200",r:"6",fill:"#FF4757"}),e.jsx("text",{x:"35",y:"215",fontSize:"9",children:"(0,0)"}),e.jsx("circle",{cx:"350",cy:"200",r:"6",fill:"#FF4757"}),e.jsx("text",{x:"335",y:"215",fontSize:"9",children:"(50,0)"}),e.jsx("circle",{cx:"200",cy:"120",r:"6",fill:"#FF4757"}),e.jsx("text",{x:"185",y:"115",fontSize:"9",children:"(40,60)"}),e.jsx("circle",{cx:"50",cy:"80",r:"6",fill:"#FF4757"}),e.jsx("text",{x:"30",y:"75",fontSize:"9",children:"(0,120)"}),e.jsx("text",{x:"200",y:"160",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Corner Points"})]}),a===6&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"80",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Z at each corner:"}),e.jsx("text",{x:"200",y:"105",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"(0,0): Z = 0"}),e.jsx("text",{x:"200",y:"125",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"(50,0): Z = 25,000"}),e.jsx("text",{x:"200",y:"145",textAnchor:"middle",fontSize:"10",fill:"#FF4757",fontWeight:"bold",children:"(40,60): Z = 62,000 ✓"}),e.jsx("text",{x:"200",y:"165",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"(0,120): Z = 84,000 (infeasible)"})]}),a===7&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"90",textAnchor:"middle",fontSize:"12",fontWeight:"bold",fill:"#FF4757",children:"Optimal Solution"}),e.jsx("text",{x:"200",y:"115",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"x = 40 chairs"}),e.jsx("text",{x:"200",y:"135",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"y = 60 tables"}),e.jsx("text",{x:"200",y:"160",textAnchor:"middle",fontSize:"12",fontWeight:"bold",fill:"#4ECDC4",children:"Z = ₹62,000"})]}),a===8&&e.jsxs("g",{children:[e.jsx("text",{x:"200",y:"80",textAnchor:"middle",fontSize:"11",fill:"#666",className:"dark:fill-gray-400",children:"Interpretation:"}),e.jsx("text",{x:"200",y:"105",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"Produce 40 chairs and 60 tables"}),e.jsx("text",{x:"200",y:"130",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"Labor: Fully utilized (240 hrs)"}),e.jsx("text",{x:"200",y:"155",textAnchor:"middle",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"Machine: 20 hrs slack"}),e.jsx("text",{x:"200",y:"180",textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#4ECDC4",children:"Maximum Profit: ₹62,000"})]})]})})]})]}),e.jsxs("div",{className:"flex justify-between items-center gap-4 mt-4",children:[e.jsx("button",{onClick:p,disabled:a===0,className:v("px-4 py-2 rounded-lg font-medium transition-all duration-300",a===0?"bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed":"bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/30"),children:"← Previous"}),e.jsxs("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:["Step ",a+1," of ",g.length]}),e.jsx("button",{onClick:d,disabled:a===g.length-1,className:v("px-4 py-2 rounded-lg font-medium transition-all duration-300",a===g.length-1?"bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed":"bg-blue-600 text-white hover:bg-blue-700"),children:"Next →"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Complete Procedure Summary"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Step"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Action"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Key Question"})]})}),e.jsx("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:g.map(n=>e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 font-medium text-gray-800 dark:text-gray-200",children:n.step}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:n.title}),e.jsx("td",{className:"px-4 py-2 text-xs text-gray-600 dark:text-gray-400",children:n.keyActions[0]})]},`summary-${n.step}`))})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Graphical LP"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Use graph paper for accurate plotting"}),e.jsx("li",{children:"Test (0,0) for shading when possible"}),e.jsx("li",{children:"Double-check all corner points"}),e.jsx("li",{children:"Verify the solution in all constraints"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting non-negativity constraints"}),e.jsx("li",{children:"Incorrect shading of feasible region"}),e.jsx("li",{children:"Missing corner points"}),e.jsx("li",{children:"Not verifying the solution"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Problem understood correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Variables clearly defined"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Objective function correctly formulated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Graph accurate with correct shading"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimal solution verified"})]})]})]})]}),c==="examples"&&e.jsx(e.Fragment,{children:e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:u.title}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:u.problem})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Variables & Objective"}),e.jsx("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:u.variables}),e.jsx("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 mt-2",children:u.objective})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Constraints"}),e.jsx("ul",{className:"list-disc list-inside text-sm font-mono text-gray-700 dark:text-gray-300 space-y-1",children:u.constraints.map((n,i)=>e.jsx("li",{children:n},`ex-const-${i}`))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Corner Points Evaluation"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 text-left text-gray-700 dark:text-gray-300",children:"Corner Point"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-700 dark:text-gray-300",children:"Z = 500x + 700y"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-700 dark:text-gray-300",children:"Status"})]})}),e.jsx("tbody",{children:u.cornerPoints.map((n,i)=>e.jsxs("tr",{className:n.status==="Optimal"?"bg-green-100 dark:bg-green-900/30":"",children:[e.jsx("td",{className:"px-4 py-2 font-mono text-gray-700 dark:text-gray-300",children:n.point}),e.jsx("td",{className:"px-4 py-2 font-mono text-gray-700 dark:text-gray-300",children:n.z.toLocaleString()}),e.jsx("td",{className:"px-4 py-2",children:e.jsx("span",{className:v("px-2 py-1 rounded text-xs font-medium",n.status==="Optimal"?"bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400":n.status==="Infeasible"?"bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"),children:n.status})})]},`cp-${i}`))})]})})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 border-l-4 border-indigo-500",children:[e.jsx("h4",{className:"font-semibold text-indigo-700 dark:text-indigo-400 mb-2",children:"Optimal Solution"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-bold",children:"Point:"})," ",u.optimal.point,e.jsx("br",{}),e.jsx("span",{className:"font-bold",children:"Variables:"})," ",u.optimal.variables,e.jsx("br",{}),e.jsx("span",{className:"font-bold",children:"Maximum Profit:"})," ",u.optimal.z]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500",children:[e.jsx("h4",{className:"font-semibold text-red-700 dark:text-red-400 mb-2",children:"⚠️ Important Note"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:["The point (40,60) is actually infeasible because it violates the machine constraint!",e.jsx("br",{}),e.jsx("span",{className:"font-bold",children:"Actual Optimal Solution:"})," ",u.actualOptimal.point,e.jsx("br",{}),e.jsx("span",{className:"font-bold",children:"Maximum Profit:"})," ",u.actualOptimal.z]})]})]})]})}),c==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:t.map(n=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsxs("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:["Problem ",n.id,": ",n.title]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:n.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>w(y===n.id?null:n.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:y===n.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>S(j===n.id?null:n.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:j===n.id?"Hide Hint":"Show Hint"})]}),j===n.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",n.hint]})}),y===n.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:n.solution})})]},n.id))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Solving LP Problems Graphically"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Follow the steps in order:"})," Don't skip any step"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Write everything down:"})," Document your variables, constraints, and calculations"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check your graph:"})," Verify intercepts and shading"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify all corner points:"})," Check each point satisfies all constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Always verify your solution:"})," Substitute back into all constraints"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(A,{title:"Graphical Solution Procedure FAQs",questions:L})}),e.jsx("div",{className:"mt-8",children:e.jsx(P,{content:q,title:"Graphical Solution Procedure",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{note:"The graphical solution procedure is the foundation of LP. I tell my students that mastering this procedure is like learning the alphabet before reading - it's essential for everything that follows. The key is to be systematic and follow each step carefully. I encourage students to practice with different types of problems until the procedure becomes second nature. This builds the intuition needed for more advanced LP topics."})})]})})},Y=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),O=[{question:"What is an x-intercept?",shortAnswer:"The point where a line crosses the x-axis (y = 0).",explanation:"The x-intercept is found by setting y = 0 in the equation and solving for x. It is written as (x, 0).",hint:"Point where line meets x-axis.",level:"basic",codeExample:"2x + 3y = 12 → when y=0, x=6 → x-intercept = (6,0)"},{question:"What is a y-intercept?",shortAnswer:"The point where a line crosses the y-axis (x = 0).",explanation:"The y-intercept is found by setting x = 0 in the equation and solving for y. It is written as (0, y).",hint:"Point where line meets y-axis.",level:"basic",codeExample:"2x + 3y = 12 → when x=0, y=4 → y-intercept = (0,4)"},{question:"How do you find the x-intercept of a linear equation?",shortAnswer:"Set y = 0 and solve for x.",explanation:"The x-intercept occurs where the line crosses the x-axis, which means the y-coordinate is 0. Substitute y = 0 into the equation and solve for x.",hint:"Set y = 0, solve for x.",level:"basic",codeExample:"3x + 2y = 12 → 3x + 2(0) = 12 → 3x = 12 → x = 4 → (4,0)"},{question:"How do you find the y-intercept of a linear equation?",shortAnswer:"Set x = 0 and solve for y.",explanation:"The y-intercept occurs where the line crosses the y-axis, which means the x-coordinate is 0. Substitute x = 0 into the equation and solve for y.",hint:"Set x = 0, solve for y.",level:"basic",codeExample:"3x + 2y = 12 → 3(0) + 2y = 12 → 2y = 12 → y = 6 → (0,6)"},{question:"Why are intercepts important in graphing?",shortAnswer:"They provide two points to draw a line accurately.",explanation:"Two points determine a straight line. Intercepts are easy to find and give two reliable points for graphing.",hint:"Two points define a line.",level:"basic",codeExample:"(4,0) and (0,6) define the line 3x + 2y = 12"},{question:"What is the x-intercept of a vertical line?",shortAnswer:"The x-intercept is the point where the vertical line crosses the x-axis.",explanation:"A vertical line x = k has x-intercept (k, 0) because all points have x = k.",hint:"Vertical line x = k → (k,0).",level:"intermediate",codeExample:"x = 4 → x-intercept = (4,0)"},{question:"What is the y-intercept of a horizontal line?",shortAnswer:"The y-intercept is the point where the horizontal line crosses the y-axis.",explanation:"A horizontal line y = k has y-intercept (0, k) because all points have y = k.",hint:"Horizontal line y = k → (0,k).",level:"intermediate",codeExample:"y = 3 → y-intercept = (0,3)"},{question:"What happens if a line passes through the origin?",shortAnswer:"Both intercepts are (0, 0).",explanation:"If a line passes through the origin, the x-intercept and y-intercept are both at the origin. The equation has no constant term.",hint:"Both intercepts at origin.",level:"intermediate",codeExample:"2x + 3y = 0 → x-intercept: (0,0), y-intercept: (0,0)"},{question:"What is the x-intercept if the line never crosses the x-axis?",shortAnswer:"There is no x-intercept (line is horizontal).",explanation:"A horizontal line y = k (where k ≠ 0) never crosses the x-axis, so it has no x-intercept.",hint:"Horizontal line has no x-intercept.",level:"intermediate",codeExample:"y = 3 → no x-intercept"},{question:"What is the y-intercept if the line never crosses the y-axis?",shortAnswer:"There is no y-intercept (line is vertical).",explanation:"A vertical line x = k (where k ≠ 0) never crosses the y-axis, so it has no y-intercept.",hint:"Vertical line has no y-intercept.",level:"intermediate",codeExample:"x = 4 → no y-intercept"},{question:"How do you find intercepts from an inequality?",shortAnswer:"Convert the inequality to equality first, then find intercepts.",explanation:"To graph an inequality, first find the intercepts of the corresponding equality (replace ≤ or ≥ with =). Then use the intercepts to draw the boundary line.",hint:"Convert to equality first.",level:"intermediate",codeExample:"2x + 3y ≤ 12 → 2x + 3y = 12 → (6,0) and (0,4)"},{question:"What is the intercept form of a line?",shortAnswer:"x/a + y/b = 1, where a is x-intercept and b is y-intercept.",explanation:"This form directly shows the intercepts. If a line has x-intercept (a,0) and y-intercept (0,b), it can be written as x/a + y/b = 1.",hint:"x/a + y/b = 1 form.",level:"advanced",codeExample:"x/6 + y/4 = 1 → x-intercept (6,0), y-intercept (0,4)"},{question:"How do you find intercepts when coefficients are fractions?",shortAnswer:"Multiply the equation by the LCM to clear fractions, then find intercepts.",explanation:"Fractions can make calculations messy. Clear fractions first by multiplying by the least common multiple of the denominators.",hint:"Clear fractions first.",level:"advanced",codeExample:"(1/2)x + (1/3)y = 1 → multiply by 6 → 3x + 2y = 6"},{question:"What does a negative intercept mean?",shortAnswer:"The line crosses the negative side of the axis.",explanation:"If the x-intercept is negative, the line crosses the x-axis on the negative side (left of origin). Similarly for negative y-intercept.",hint:"Line crosses negative axis.",level:"intermediate",codeExample:"x-intercept = (-2,0) → line crosses x-axis at -2"},{question:"How do you graph a line using intercepts?",shortAnswer:"Plot the x-intercept and y-intercept, then draw a line through them.",explanation:"Find both intercepts, plot them on the coordinate plane, and connect them with a straight line.",hint:"Plot intercepts, connect with line.",level:"basic",codeExample:"Plot (6,0) and (0,4), then draw line through them"},{question:"What is the slope-intercept form of a line?",shortAnswer:"y = mx + b, where m is slope and b is y-intercept.",explanation:"In slope-intercept form, the y-intercept is directly visible as the constant term b. The x-intercept can be found by setting y = 0 and solving for x.",hint:"y = mx + b form.",level:"intermediate",codeExample:"y = -2x + 4 → y-intercept: (0,4), x-intercept: (2,0)"},{question:"How do you find intercepts from slope-intercept form?",shortAnswer:"The y-intercept is b. For x-intercept, set y = 0 and solve for x.",explanation:"In y = mx + b, b is the y-intercept. To find x-intercept, substitute y = 0 and solve for x.",hint:"y-intercept = b, x-intercept = -b/m.",level:"intermediate",codeExample:"y = -2x + 4 → y-intercept: (0,4), x-intercept: (2,0)"},{question:"What is the relationship between intercepts and constraints in LP?",shortAnswer:"Intercepts help graph constraint boundaries in LP problems.",explanation:"In LP, each constraint is a linear inequality. Finding intercepts of the corresponding equality helps draw the constraint boundary line.",hint:"Intercepts graph constraint boundaries.",level:"intermediate",codeExample:"3x + 2y ≤ 120 → 3x + 2y = 120 → (40,0) and (0,60)"}],Z=`TOPIC 1: FINDING INTERCEPTS\r
===========================\r
\r
INTRODUCTION\r
------------\r
Intercepts are fundamental points in graphing linear equations. The \r
x-intercept is where a line crosses the x-axis (y=0), and the y-intercept \r
is where a line crosses the y-axis (x=0). Finding intercepts is the \r
quickest way to graph a linear equation.\r
\r
DEFINITIONS\r
-----------\r
x-intercept: Point where line crosses x-axis → (x, 0)\r
y-intercept: Point where line crosses y-axis → (0, y)\r
\r
HOW TO FIND INTERCEPTS\r
----------------------\r
x-intercept (set y = 0):\r
1. Substitute y = 0 into the equation\r
2. Solve for x\r
3. Write as (x, 0)\r
\r
y-intercept (set x = 0):\r
1. Substitute x = 0 into the equation\r
2. Solve for y\r
3. Write as (0, y)\r
\r
EXAMPLES\r
--------\r
Equation: 2x + 3y = 12\r
\r
x-intercept (y = 0):\r
2x + 3(0) = 12\r
2x = 12\r
x = 6\r
x-intercept = (6, 0)\r
\r
y-intercept (x = 0):\r
2(0) + 3y = 12\r
3y = 12\r
y = 4\r
y-intercept = (0, 4)\r
\r
SPECIAL CASES\r
-------------\r
Vertical Line (x = k):\r
- x-intercept: (k, 0)\r
- No y-intercept (unless k = 0)\r
\r
Horizontal Line (y = k):\r
- y-intercept: (0, k)\r
- No x-intercept (unless k = 0)\r
\r
Line Through Origin (ax + by = 0):\r
- x-intercept: (0, 0)\r
- y-intercept: (0, 0)\r
\r
WHY INTERCEPTS MATTER\r
---------------------\r
1. Quickest way to graph linear equations\r
2. Foundation for graphing constraints in LP\r
3. Helps visualize feasible regions\r
4. Essential for finding corner points\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting to set the other variable to zero\r
2. Confusing x and y intercepts\r
3. Incorrect signs when solving\r
4. Not checking if intercept is valid\r
\r
BEST PRACTICES\r
--------------\r
1. Set y = 0 to find x-intercept\r
2. Set x = 0 to find y-intercept\r
3. Check by substituting back\r
4. Label intercepts clearly\r
5. Use intercepts to draw lines\r
\r
TEACHER'S NOTE\r
--------------\r
Finding intercepts is a fundamental skill for graphical LP. \r
I tell students that intercepts are like 'anchors' that help \r
you draw accurate lines. Practice finding intercepts until \r
it becomes second nature."`,W=()=>{const[c,N]=l.useState("concept"),[a,k]=l.useState({}),[b,E]=l.useState(null),[y,w]=l.useState(null),j=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Basic Intercepts",problem:"Find the x and y intercepts of the equation: 2x + 3y = 12",solution:`x-intercept: (6, 0)
y-intercept: (0, 4)`,detailedSolution:`Step 1: Find x-intercept (set y = 0)
2x + 3(0) = 12
2x = 12
x = 6
x-intercept = (6, 0)

Step 2: Find y-intercept (set x = 0)
2(0) + 3y = 12
3y = 12
y = 4
y-intercept = (0, 4)

Step 3: Plot points and draw line
Plot (6, 0) and (0, 4)
Draw line through these points`},{id:2,title:"Example 2: Negative Coefficients",problem:"Find the x and y intercepts of the equation: 3x - 2y = 6",solution:`x-intercept: (2, 0)
y-intercept: (0, -3)`,detailedSolution:`Step 1: Find x-intercept (set y = 0)
3x - 2(0) = 6
3x = 6
x = 2
x-intercept = (2, 0)

Step 2: Find y-intercept (set x = 0)
3(0) - 2y = 6
-2y = 6
y = -3
y-intercept = (0, -3)

Step 3: Plot points and draw line
Plot (2, 0) and (0, -3)
Draw line through these points`},{id:3,title:"Example 3: Vertical Line",problem:"Find the x and y intercepts of the equation: x = 4",solution:`x-intercept: (4, 0)
y-intercept: None (vertical line)`,detailedSolution:`Step 1: Identify the equation type
x = 4 is a vertical line

Step 2: Find x-intercept
All points on x = 4 have x = 4
When y = 0, x = 4
x-intercept = (4, 0)

Step 3: Find y-intercept
Vertical lines do not cross the y-axis
Unless x = 0 (which it doesn't)
No y-intercept

Step 4: Graph the line
Draw vertical line at x = 4`},{id:4,title:"Example 4: Horizontal Line",problem:"Find the x and y intercepts of the equation: y = 3",solution:`x-intercept: None (horizontal line)
y-intercept: (0, 3)`,detailedSolution:`Step 1: Identify the equation type
y = 3 is a horizontal line

Step 2: Find x-intercept
Horizontal lines do not cross the x-axis
Unless y = 0 (which it doesn't)
No x-intercept

Step 3: Find y-intercept
All points on y = 3 have y = 3
When x = 0, y = 3
y-intercept = (0, 3)

Step 4: Graph the line
Draw horizontal line at y = 3`}],C=[{id:1,title:"Find Intercepts",problem:"Find the x and y intercepts of: 4x + 2y = 8",hint:"Set x=0 to find y-intercept, set y=0 to find x-intercept.",solution:`x-intercept: (2, 0)
y-intercept: (0, 4)`},{id:2,title:"Find Intercepts with Fractions",problem:"Find the x and y intercepts of: 2x + 5y = 10",hint:"Set x=0 and solve for y, set y=0 and solve for x.",solution:`x-intercept: (5, 0)
y-intercept: (0, 2)`},{id:3,title:"Find Intercepts from Word Problem",problem:"A company produces two products. The labor constraint is: 3x + 4y ≤ 120. Find the intercepts to graph this constraint.",hint:"Convert to equality first: 3x + 4y = 120. Then find intercepts.",solution:`x-intercept: (40, 0)
y-intercept: (0, 30)`}],g=t=>{k(d=>({...d,[t]:!d[t]}))},u=()=>{const[t,d]=l.useState(2),[p,n]=l.useState(3),[i,m]=l.useState(12),x=i/t,h=i/p;return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Intercept Calculator"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300 mb-3",children:["Equation: ",t,"x + ",p,"y = ",i]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient a (x)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:t,onChange:r=>d(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:t})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient b (y)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:p,onChange:r=>n(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:p})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Constant c"}),e.jsx("input",{type:"range",min:"1",max:"20",value:i,onChange:r=>m(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:i})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"x-intercept:"})," (",x.toFixed(1),", 0)"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"y-intercept:"})," (0, ",h.toFixed(1),")"]})]})]}),e.jsx("div",{className:"flex justify-center items-center",children:e.jsxs("svg",{viewBox:"0 0 400 400",className:"w-full max-w-sm h-auto",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"400",fill:"#f8f9fa",className:"dark:fill-gray-700"}),Array.from({length:10},(r,o)=>e.jsxs("g",{children:[e.jsx("line",{x1:40+o*32,y1:"40",x2:40+o*32,y2:"360",stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"}),e.jsx("line",{x1:"40",y1:40+o*32,x2:"360",y2:40+o*32,stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"})]},`grid-${o}`)),e.jsx("line",{x1:"40",y1:"360",x2:"360",y2:"360",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("line",{x1:"40",y1:"360",x2:"40",y2:"40",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("text",{x:"355",y:"380",textAnchor:"end",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"x"}),e.jsx("text",{x:"25",y:"45",textAnchor:"middle",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"y"}),e.jsx("text",{x:"40",y:"380",textAnchor:"start",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"0"}),Array.from({length:10},(r,o)=>{const s=o,f=40+s*32,T=360-s*32;return e.jsxs("g",{children:[e.jsx("text",{x:f,y:"375",textAnchor:"middle",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:s}),e.jsx("text",{x:"30",y:T+3,textAnchor:"end",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:s})]},`scale-${o}`)}),(()=>{const r=Math.min(x,10),o=Math.min(h,10),s=40+(r>0?r*32:40),f=360,T=40,F=360-(o>0?o*32:0);return e.jsx("line",{x1:Math.min(s,360),y1:Math.min(f,360),x2:Math.min(T,360),y2:Math.max(F,40),stroke:"#FF6B6B",strokeWidth:"3"})})(),x>=0&&x<=10&&e.jsxs("g",{children:[e.jsx("circle",{cx:40+x*32,cy:"360",r:"6",fill:"#4ECDC4",stroke:"white",strokeWidth:"2",children:e.jsx("animate",{attributeName:"r",values:"6;8;6",dur:"1.5s",repeatCount:"indefinite"})}),e.jsxs("text",{x:40+x*32,y:"380",textAnchor:"middle",fontSize:"9",fill:"#4ECDC4",children:["(",x.toFixed(1),",0)"]})]}),h>=0&&h<=10&&e.jsxs("g",{children:[e.jsx("circle",{cx:"40",cy:360-h*32,r:"6",fill:"#FFE66D",stroke:"white",strokeWidth:"2",children:e.jsx("animate",{attributeName:"r",values:"6;8;6",dur:"1.5s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsxs("text",{x:"10",y:360-h*32+3,textAnchor:"start",fontSize:"9",fill:"#FFE66D",children:["(0,",h.toFixed(1),")"]})]}),e.jsxs("text",{x:"200",y:"25",textAnchor:"middle",fontSize:"12",fill:"#FF6B6B",className:"dark:fill-red-400",children:[t,"x + ",p,"y = ",i]}),e.jsxs("g",{transform:"translate(270, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"70",rx:"5",fill:"white",stroke:"#ddd",strokeWidth:"1",className:"dark:fill-gray-700 dark:stroke-gray-600"}),e.jsx("text",{x:"10",y:"18",fontSize:"9",fontWeight:"bold",fill:"#333",className:"dark:fill-gray-300",children:"Legend"}),e.jsx("circle",{cx:"20",cy:"35",r:"5",fill:"#4ECDC4"}),e.jsx("text",{x:"30",y:"39",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"x-intercept"}),e.jsx("circle",{cx:"20",cy:"55",r:"5",fill:"#FFE66D"}),e.jsx("text",{x:"30",y:"59",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"y-intercept"})]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Finding Intercepts"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to find x and y intercepts of linear equations - a fundamental skill for graphing constraints in linear programming."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:j.map(t=>e.jsx("button",{onClick:()=>N(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",c===t.id?"bg-green-600 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[c==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Intercepts?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Intercepts are points where a line crosses the x-axis or y-axis. The x-intercept is where the line crosses the x-axis (y = 0), and the y-intercept is where the line crosses the y-axis (x = 0). Finding intercepts is the quickest way to graph a linear equation."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"x-intercept:"})," Point where line crosses x-axis (y=0)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"y-intercept:"})," Point where line crosses y-axis (x=0)"]}),e.jsx("li",{children:"Intercepts give two points to draw a line"}),e.jsx("li",{children:"Essential for graphing constraints in LP"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why They Matter"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Quickest way to graph linear equations"}),e.jsx("li",{children:"Foundation for graphical LP"}),e.jsx("li",{children:"Helps visualize resource constraints"}),e.jsx("li",{children:"Essential for finding feasible regions"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Find Intercepts"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Finding x-intercept"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsx("li",{children:"Set y = 0 in the equation"}),e.jsx("li",{children:"Solve for x"}),e.jsx("li",{children:"The point is (x, 0)"})]}),e.jsxs("div",{className:"mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded text-xs font-mono",children:["Example: 2x + 3y = 12",e.jsx("br",{}),"2x + 3(0) = 12 → 2x = 12 → x = 6",e.jsx("br",{}),"x-intercept: (6, 0)"]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Finding y-intercept"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-2",children:[e.jsx("li",{children:"Set x = 0 in the equation"}),e.jsx("li",{children:"Solve for y"}),e.jsx("li",{children:"The point is (0, y)"})]}),e.jsxs("div",{className:"mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded text-xs font-mono",children:["Example: 2x + 3y = 12",e.jsx("br",{}),"2(0) + 3y = 12 → 3y = 12 → y = 4",e.jsx("br",{}),"y-intercept: (0, 4)"]})]})]})]}),e.jsx(u,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Finding Intercepts"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always set one variable to zero to find the other intercept"}),e.jsx("li",{children:"Check your work by substituting back into the equation"}),e.jsx("li",{children:"For inequalities, find intercepts of the corresponding equality"}),e.jsx("li",{children:"Label intercepts clearly on your graph"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting to set the other variable to zero"}),e.jsx("li",{children:"Confusing x and y intercepts"}),e.jsx("li",{children:"Incorrect signs when solving"}),e.jsx("li",{children:"Not checking if intercept is valid"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Equation identified as linear"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"x-intercept found by setting y=0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"y-intercept found by setting x=0"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Intercepts checked by substitution"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Points plotted correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Line drawn through intercepts"})]})]})]})]}),c==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>g(t.id),className:"px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300",children:a[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),a[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),c==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:C.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>E(b===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:b===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>w(y===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:y===t.id?"Hide Hint":"Show Hint"})]}),y===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"💡 Tips for Finding Intercepts"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Set y=0 for x-intercept:"})," The line crosses x-axis where y=0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Set x=0 for y-intercept:"})," The line crosses y-axis where x=0"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check your work:"})," Substitute intercepts back into the equation"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Label clearly:"})," Always label intercepts as (x,0) and (0,y)"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(A,{title:"Finding Intercepts FAQs",questions:O})}),e.jsx("div",{className:"mt-8",children:e.jsx(P,{content:Z,title:"Finding Intercepts",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{note:"Finding intercepts is one of the most fundamental skills in graphical LP. I tell my students that intercepts are like 'anchors' that help you draw accurate constraint lines. The beauty of intercepts is their simplicity - set one variable to zero, solve for the other, and you have a point. With two intercepts, you can draw any line. I encourage students to practice finding intercepts until it becomes second nature - this speed and accuracy will serve them well in more complex LP problems."})})]})})},J=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})),D=[{question:"What is a constraint line in LP?",shortAnswer:"A line representing the boundary of a constraint in a linear programming problem.",explanation:"Each constraint is plotted as a line on a graph. The line divides the plane into feasible and infeasible regions.",hint:"Boundary of a constraint.",level:"basic",codeExample:"3x + 2y = 120 is a constraint line"},{question:"What is the easiest way to plot a constraint line?",shortAnswer:"Using x and y intercepts.",explanation:"Find the x-intercept (set y=0) and y-intercept (set x=0), plot both points, and draw a line through them.",hint:"Use intercepts for quick plotting.",level:"basic",codeExample:"3x + 2y = 120 → (40,0) and (0,60)"},{question:"How do you plot a vertical constraint line?",shortAnswer:"Draw a vertical line at x = k.",explanation:"A vertical constraint has the form x = k. Plot points with x = k and draw a vertical line through them.",hint:"Vertical line at constant x.",level:"intermediate",codeExample:"x = 4 → vertical line at x = 4"},{question:"How do you plot a horizontal constraint line?",shortAnswer:"Draw a horizontal line at y = k.",explanation:"A horizontal constraint has the form y = k. Plot points with y = k and draw a horizontal line through them.",hint:"Horizontal line at constant y.",level:"intermediate",codeExample:"y = 3 → horizontal line at y = 3"},{question:"What is the x-intercept method for plotting lines?",shortAnswer:"Find the x-intercept by setting y = 0 and solving for x.",explanation:"The x-intercept is where the line crosses the x-axis. Plot this point, then find the y-intercept and connect them.",hint:"Set y = 0, solve for x.",level:"basic",codeExample:"3x + 2y = 120 → y=0 → 3x=120 → x=40 → (40,0)"},{question:"What is the y-intercept method for plotting lines?",shortAnswer:"Find the y-intercept by setting x = 0 and solving for y.",explanation:"The y-intercept is where the line crosses the y-axis. Plot this point, then find the x-intercept and connect them.",hint:"Set x = 0, solve for y.",level:"basic",codeExample:"3x + 2y = 120 → x=0 → 2y=120 → y=60 → (0,60)"},{question:"What if the constraint line passes through the origin?",shortAnswer:"Both intercepts are at the origin (0,0), so use another method.",explanation:"If the line passes through the origin, intercepts don't give two distinct points. Use slope or find another point on the line.",hint:"Origin point needs another method.",level:"intermediate",codeExample:"2x + 3y = 0 → passes through origin"},{question:"How do you plot a line with fractional intercepts?",shortAnswer:"Plot the fractions as decimal approximations or find integer points.",explanation:"If intercepts are fractions, you can plot them as decimals or find other integer points on the line.",hint:"Use decimals or integer points.",level:"intermediate",codeExample:"4x + 6y = 12 → (3,0) and (0,2) are integers"},{question:"How do you check if a point is on a constraint line?",shortAnswer:"Substitute the point into the equation and verify it satisfies the equality.",explanation:"If the point (x,y) satisfies the equation, it lies on the line. This is useful for checking your plot.",hint:"Substitute and verify.",level:"intermediate",codeExample:"Check (4,0) in 3x + 2y = 12 → 12 = 12 ✓"},{question:"What is the slope-intercept form of a constraint?",shortAnswer:"y = mx + b, where m is slope and b is y-intercept.",explanation:"The slope-intercept form makes it easy to plot lines using the y-intercept and slope.",hint:"y = mx + b form.",level:"intermediate",codeExample:"3x + 2y = 12 → y = -3/2x + 6"},{question:"How do you convert a constraint to slope-intercept form?",shortAnswer:"Solve the equation for y.",explanation:"Isolate y on one side of the equation. The coefficient of x is the slope, and the constant is the y-intercept.",hint:"Solve for y.",level:"intermediate",codeExample:"3x + 2y = 12 → y = -3/2x + 6"},{question:"What is the slope of a constraint line?",shortAnswer:"The slope indicates the steepness and direction of the line.",explanation:"Slope = (change in y)/(change in x). For ax + by = c, the slope is -a/b.",hint:"Rise over run.",level:"intermediate",codeExample:"3x + 2y = 12 → slope = -3/2"},{question:"How do you plot multiple constraint lines?",shortAnswer:"Plot each line separately using intercepts on the same graph.",explanation:"Plot each constraint line on the same coordinate plane. The feasible region is where all constraints overlap.",hint:"Plot each line on the same graph.",level:"intermediate",codeExample:"Plot 3x+2y=12 and x+y=5 on same graph"},{question:"What if a constraint has no intercept?",shortAnswer:"The line is either vertical or horizontal.",explanation:"If a line has no x-intercept, it's horizontal (y = k). If it has no y-intercept, it's vertical (x = k).",hint:"Vertical or horizontal line.",level:"intermediate",codeExample:"x = 4 has no y-intercept, y = 3 has no x-intercept"},{question:"How do you plot a line using slope and a point?",shortAnswer:"Plot the point, then use the slope to find another point.",explanation:"From a known point, move according to the slope (rise/run) to find another point. Draw the line through both.",hint:"Use slope to find second point.",level:"advanced",codeExample:"Slope = 2, point (1,3) → another point (2,5)"},{question:"What is the relationship between constraint lines and the feasible region?",shortAnswer:"Constraint lines form the boundaries of the feasible region.",explanation:"The feasible region is the intersection of all half-planes defined by the constraints. Constraint lines are the boundaries of these half-planes.",hint:"Lines define the boundaries.",level:"intermediate",codeExample:"Lines 3x+2y=12 and x+y=5 bound the feasible region"},{question:"How do you label constraint lines on a graph?",shortAnswer:"Write the equation of the line next to it.",explanation:"Label each line with its equation (e.g., 3x + 2y = 12). This helps identify constraints when finding the feasible region.",hint:"Label with equation.",level:"basic",codeExample:"Label line as 3x + 2y = 12"},{question:"What is the standard form of a linear equation?",shortAnswer:"ax + by = c, where a, b, and c are constants.",explanation:"The standard form is useful for finding intercepts. To find intercepts, set one variable to zero and solve for the other.",hint:"ax + by = c form.",level:"basic",codeExample:"3x + 2y = 12 is in standard form"}],H=`TOPIC 2: PLOTTING CONSTRAINT LINES\r
==================================\r
\r
INTRODUCTION\r
------------\r
Plotting constraint lines is a fundamental skill in graphical LP. \r
Each constraint in an LP problem becomes a line on the coordinate \r
plane, and the feasible region is determined by the intersection \r
of all constraint lines.\r
\r
WHAT IS A CONSTRAINT LINE?\r
--------------------------\r
A constraint line is the graphical representation of the boundary \r
of a constraint. It divides the plane into feasible and infeasible \r
regions.\r
\r
METHODS TO PLOT CONSTRAINT LINES\r
--------------------------------\r
Method 1: Intercepts\r
1. Convert inequality to equality\r
2. Find x-intercept (set y = 0)\r
3. Find y-intercept (set x = 0)\r
4. Plot both points\r
5. Draw line through them\r
\r
Method 2: Slope-Intercept\r
1. Convert to y = mx + b\r
2. Plot y-intercept (0,b)\r
3. Use slope to find another point\r
4. Draw line through points\r
\r
Method 3: Special Lines\r
1. Vertical: x = k\r
2. Horizontal: y = k\r
3. Draw line at constant value\r
\r
EXAMPLE\r
-------\r
Constraint: 3x + 2y = 120\r
\r
x-intercept (y = 0):\r
3x + 2(0) = 120\r
3x = 120\r
x = 40\r
x-intercept = (40, 0)\r
\r
y-intercept (x = 0):\r
3(0) + 2y = 120\r
2y = 120\r
y = 60\r
y-intercept = (0, 60)\r
\r
Plot (40,0) and (0,60) and draw line.\r
\r
SPECIAL CASES\r
-------------\r
Vertical Line (x = k):\r
- Draw vertical line at x = k\r
- x-intercept: (k, 0)\r
- No y-intercept (unless k = 0)\r
\r
Horizontal Line (y = k):\r
- Draw horizontal line at y = k\r
- y-intercept: (0, k)\r
- No x-intercept (unless k = 0)\r
\r
Line Through Origin (ax + by = 0):\r
- Both intercepts at (0,0)\r
- Use slope to find another point\r
\r
KEY TERMS\r
---------\r
• Constraint Line: Boundary of a constraint\r
• x-intercept: Point where line crosses x-axis\r
• y-intercept: Point where line crosses y-axis\r
• Slope: Steepness and direction of line\r
• Feasible Region: Overlap of all constraints\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting to convert inequality to equality\r
2. Plotting intercepts incorrectly\r
3. Drawing line through wrong points\r
4. Not labeling constraint lines\r
\r
BEST PRACTICES\r
--------------\r
1. Use intercepts when possible\r
2. Check your work with substitution\r
3. Use graph paper for accuracy\r
4. Label all constraint lines\r
5. Plot multiple lines on same graph\r
\r
TEACHER'S NOTE\r
--------------\r
Plotting constraint lines accurately is essential for graphical \r
LP. I tell students that each constraint line is like a fence \r
that limits where you can go. Practice plotting lines until \r
it becomes quick and accurate."`,R=()=>{const[c,N]=l.useState("concept"),[a,k]=l.useState({}),[b,E]=l.useState(null),[y,w]=l.useState(null),j=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Basic Constraint Line",problem:"Plot the constraint line: 2x + 3y = 12",solution:`Intercepts: (6, 0) and (0, 4)
Draw line through these points.`,detailedSolution:`Step 1: Find x-intercept (set y = 0)
2x + 3(0) = 12
2x = 12
x = 6
x-intercept = (6, 0)

Step 2: Find y-intercept (set x = 0)
2(0) + 3y = 12
3y = 12
y = 4
y-intercept = (0, 4)

Step 3: Plot the points
Plot (6, 0) and (0, 4) on the coordinate plane

Step 4: Draw the line
Connect the points with a straight line

Step 5: Label the line
Label as 2x + 3y = 12`},{id:2,title:"Example 2: Constraint with Negative Slope",problem:"Plot the constraint line: 3x - 2y = 6",solution:`Intercepts: (2, 0) and (0, -3)
Draw line through these points.`,detailedSolution:`Step 1: Find x-intercept (set y = 0)
3x - 2(0) = 6
3x = 6
x = 2
x-intercept = (2, 0)

Step 2: Find y-intercept (set x = 0)
3(0) - 2y = 6
-2y = 6
y = -3
y-intercept = (0, -3)

Step 3: Plot the points
Plot (2, 0) and (0, -3) on the coordinate plane

Step 4: Draw the line
Connect the points with a straight line

Step 5: Label the line
Label as 3x - 2y = 6`},{id:3,title:"Example 3: Vertical Constraint Line",problem:"Plot the constraint line: x = 4",solution:`Vertical line at x = 4
x-intercept: (4, 0)
No y-intercept`,detailedSolution:`Step 1: Identify the type of line
x = 4 is a vertical line

Step 2: Find any points on the line
All points have x = 4
Points: (4, 0), (4, 3), (4, -2)

Step 3: Plot the points
Plot (4, 0), (4, 3), (4, -2)

Step 4: Draw the line
Draw a vertical line through x = 4

Step 5: Label the line
Label as x = 4`},{id:4,title:"Example 4: Horizontal Constraint Line",problem:"Plot the constraint line: y = 3",solution:`Horizontal line at y = 3
y-intercept: (0, 3)
No x-intercept`,detailedSolution:`Step 1: Identify the type of line
y = 3 is a horizontal line

Step 2: Find any points on the line
All points have y = 3
Points: (0, 3), (2, 3), (-1, 3)

Step 3: Plot the points
Plot (0, 3), (2, 3), (-1, 3)

Step 4: Draw the line
Draw a horizontal line through y = 3

Step 5: Label the line
Label as y = 3`},{id:5,title:"Example 5: Constraint with Fractional Intercepts",problem:"Plot the constraint line: 4x + 6y = 12",solution:`Intercepts: (3, 0) and (0, 2)
Draw line through these points.`,detailedSolution:`Step 1: Find x-intercept (set y = 0)
4x + 6(0) = 12
4x = 12
x = 3
x-intercept = (3, 0)

Step 2: Find y-intercept (set x = 0)
4(0) + 6y = 12
6y = 12
y = 2
y-intercept = (0, 2)

Step 3: Plot the points
Plot (3, 0) and (0, 2) on the coordinate plane

Step 4: Draw the line
Connect the points with a straight line

Step 5: Label the line
Label as 4x + 6y = 12`}],C=[{id:1,title:"Plot Constraint Line",problem:`Plot the constraint line: 2x + 4y = 8

Find:
(a) x-intercept
(b) y-intercept
(c) Draw the line`,hint:"Find intercepts by setting y=0 and x=0, then plot and connect.",solution:`x-intercept: (4, 0), y-intercept: (0, 2)
Line through these points.`},{id:2,title:"Plot Constraint Line with Negative Intercept",problem:`Plot the constraint line: 2x - y = 4

Find intercepts and draw the line.`,hint:"Find intercepts: set y=0 for x-intercept, set x=0 for y-intercept.",solution:`x-intercept: (2, 0), y-intercept: (0, -4)
Line through these points.`},{id:3,title:"Plot Multiple Constraint Lines",problem:`Plot these constraint lines on the same graph:
3x + 2y = 12
x + y = 5

Find where they intersect.`,hint:"Plot each line separately using intercepts. Find intersection by solving the system.",solution:`Line 1: (4,0) and (0,6)
Line 2: (5,0) and (0,5)
Intersection: (2, 3)`}],g=t=>{k(d=>({...d,[t]:!d[t]}))},u=()=>{const[t,d]=l.useState(2),[p,n]=l.useState(3),[i,m]=l.useState(12),x=i/t,h=i/p;return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Line Plotter"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300 mb-3",children:["Equation: ",t,"x + ",p,"y = ",i]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient a (x)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:t,onChange:r=>d(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:t})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient b (y)"}),e.jsx("input",{type:"range",min:"1",max:"10",value:p,onChange:r=>n(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:p})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Constant c"}),e.jsx("input",{type:"range",min:"1",max:"20",value:i,onChange:r=>m(Number(r.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:i})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"x-intercept:"})," (",x.toFixed(1),", 0)"]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"y-intercept:"})," (0, ",h.toFixed(1),")"]})]})]}),e.jsx("div",{className:"flex justify-center items-center",children:e.jsxs("svg",{viewBox:"0 0 400 400",className:"w-full max-w-sm h-auto",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"400",fill:"#f8f9fa",className:"dark:fill-gray-700"}),Array.from({length:10},(r,o)=>e.jsxs("g",{children:[e.jsx("line",{x1:40+o*32,y1:"40",x2:40+o*32,y2:"360",stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"}),e.jsx("line",{x1:"40",y1:40+o*32,x2:"360",y2:40+o*32,stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"})]},`grid-${o}`)),e.jsx("line",{x1:"40",y1:"360",x2:"360",y2:"360",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("line",{x1:"40",y1:"360",x2:"40",y2:"40",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("text",{x:"355",y:"380",textAnchor:"end",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"x"}),e.jsx("text",{x:"25",y:"45",textAnchor:"middle",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"y"}),e.jsx("text",{x:"40",y:"380",textAnchor:"start",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"0"}),Array.from({length:10},(r,o)=>{const s=o,f=40+s*32,T=360-s*32;return e.jsxs("g",{children:[e.jsx("text",{x:f,y:"375",textAnchor:"middle",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:s}),e.jsx("text",{x:"30",y:T+3,textAnchor:"end",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:s})]},`scale-${o}`)}),(()=>{const r=Math.min(x,10),o=Math.min(h,10),s=40+(r>0?r*32:40),f=360,T=40,F=360-(o>0?o*32:0);return e.jsx("line",{x1:Math.min(s,360),y1:Math.min(f,360),x2:Math.min(T,360),y2:Math.max(F,40),stroke:"#FF6B6B",strokeWidth:"3",children:e.jsx("animate",{attributeName:"stroke-dashoffset",values:"0;50",dur:"3s",repeatCount:"indefinite"})})})(),x>=0&&x<=10&&e.jsxs("g",{children:[e.jsx("circle",{cx:40+x*32,cy:"360",r:"7",fill:"#4ECDC4",stroke:"white",strokeWidth:"2",children:e.jsx("animate",{attributeName:"r",values:"7;9;7",dur:"1.5s",repeatCount:"indefinite"})}),e.jsxs("text",{x:40+x*32,y:"380",textAnchor:"middle",fontSize:"9",fill:"#4ECDC4",children:["(",x.toFixed(1),",0)"]})]}),h>=0&&h<=10&&e.jsxs("g",{children:[e.jsx("circle",{cx:"40",cy:360-h*32,r:"7",fill:"#FFE66D",stroke:"white",strokeWidth:"2",children:e.jsx("animate",{attributeName:"r",values:"7;9;7",dur:"1.5s",begin:"0.5s",repeatCount:"indefinite"})}),e.jsxs("text",{x:"10",y:360-h*32+3,textAnchor:"start",fontSize:"9",fill:"#FFE66D",children:["(0,",h.toFixed(1),")"]})]}),e.jsxs("text",{x:"200",y:"25",textAnchor:"middle",fontSize:"12",fill:"#FF6B6B",className:"dark:fill-red-400",children:[t,"x + ",p,"y = ",i]}),e.jsxs("g",{transform:"translate(270, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"80",rx:"5",fill:"white",stroke:"#ddd",strokeWidth:"1",className:"dark:fill-gray-700 dark:stroke-gray-600"}),e.jsx("text",{x:"10",y:"18",fontSize:"9",fontWeight:"bold",fill:"#333",className:"dark:fill-gray-300",children:"Legend"}),e.jsx("line",{x1:"10",y1:"35",x2:"30",y2:"35",stroke:"#FF6B6B",strokeWidth:"3"}),e.jsx("text",{x:"35",y:"39",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"Constraint"}),e.jsx("circle",{cx:"20",cy:"55",r:"5",fill:"#4ECDC4"}),e.jsx("text",{x:"30",y:"59",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"x-intercept"}),e.jsx("circle",{cx:"20",cy:"70",r:"5",fill:"#FFE66D"}),e.jsx("text",{x:"30",y:"74",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"y-intercept"})]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Plotting Constraint Lines"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to plot constraint lines on a coordinate plane using intercepts and other methods - a critical skill for solving LP problems graphically."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:j.map(t=>e.jsx("button",{onClick:()=>N(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",c===t.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[c==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What are Constraint Lines?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Constraint lines are the graphical representation of the boundaries of constraints in a linear programming problem. Each constraint is plotted as a line on a coordinate plane, and the feasible region is determined by the intersection of all constraint lines."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Each constraint becomes a line on the graph"}),e.jsx("li",{children:"Intercepts are the easiest way to plot lines"}),e.jsx("li",{children:"Lines divide the plane into feasible and infeasible regions"}),e.jsx("li",{children:"Multiple lines form the feasible region"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why They Matter"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Foundation for graphical LP"}),e.jsx("li",{children:"Visualize resource constraints"}),e.jsx("li",{children:"Identify feasible region"}),e.jsx("li",{children:"Find corner points for optimization"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Plot Constraint Lines"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Method 1: Intercepts"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Convert to equality"}),e.jsx("li",{children:"Find x-intercept (y=0)"}),e.jsx("li",{children:"Find y-intercept (x=0)"}),e.jsx("li",{children:"Plot both points"}),e.jsx("li",{children:"Draw line through them"})]}),e.jsx("div",{className:"mt-2 text-xs text-gray-500 dark:text-gray-400",children:"Best for: Most linear equations"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Method 2: Slope-Intercept"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Convert to y = mx + b"}),e.jsx("li",{children:"Plot y-intercept (0,b)"}),e.jsx("li",{children:"Use slope to find another point"}),e.jsx("li",{children:"Draw line through points"})]}),e.jsx("div",{className:"mt-2 text-xs text-gray-500 dark:text-gray-400",children:"Best for: Equations with clear slope"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Method 3: Special Lines"}),e.jsxs("ol",{className:"list-decimal list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Vertical: x = k"}),e.jsx("li",{children:"Horizontal: y = k"}),e.jsx("li",{children:"Draw line at constant value"})]}),e.jsx("div",{className:"mt-2 text-xs text-gray-500 dark:text-gray-400",children:"Best for: Vertical or horizontal constraints"})]})]})]}),e.jsx(u,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Plotting Constraint Lines"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always use intercepts when possible - it's the fastest method"}),e.jsx("li",{children:"Check your work by verifying points on the line"}),e.jsx("li",{children:"Use graph paper for accuracy"}),e.jsx("li",{children:"Label each constraint line clearly"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting to convert inequality to equality"}),e.jsx("li",{children:"Plotting intercepts incorrectly"}),e.jsx("li",{children:"Drawing line through wrong points"}),e.jsx("li",{children:"Not labeling constraint lines"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Constraint converted to equality"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"x-intercept found correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"y-intercept found correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Points plotted accurately"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Line drawn through points"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Constraint line labeled"})]})]})]})]}),c==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>g(t.id),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:a[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),a[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),c==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:C.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>E(b===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:b===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>w(y===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:y===t.id?"Hide Hint":"Show Hint"})]}),y===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Plotting Constraint Lines"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use intercepts:"})," The quickest way to plot most lines"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check your points:"})," Verify they satisfy the equation"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use a ruler:"})," Draw straight lines for accuracy"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Label clearly:"})," Always label your constraint lines"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(A,{title:"Plotting Constraint Lines FAQs",questions:D})}),e.jsx("div",{className:"mt-8",children:e.jsx(P,{content:H,title:"Plotting Constraint Lines",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{note:"Plotting constraint lines is the visual foundation of graphical LP. I tell my students that each constraint line is like a fence - it defines a boundary that limits where you can go. The skill of accurately plotting lines using intercepts is essential for finding the feasible region and solving LP problems. I encourage students to practice plotting lines until they can do it quickly and accurately - this speed will be invaluable when solving complex LP problems."})})]})})},X=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),B=[{question:"What is the feasible region in LP?",shortAnswer:"The set of all points that satisfy all constraints simultaneously.",explanation:"The feasible region is the intersection of all constraint half-planes. It contains all possible solutions to the LP problem.",hint:"All points that satisfy every constraint.",level:"basic",codeExample:"Feasible region = intersection of all shaded areas"},{question:"How do you find the feasible region?",shortAnswer:"Graph all constraints, shade each half-plane, and find where all shaded regions overlap.",explanation:"Step 1: Graph each constraint as a line. Step 2: Shade the feasible side of each. Step 3: The overlap is the feasible region.",hint:"Graph → Shade → Overlap.",level:"intermediate",codeExample:"Intersection of all shaded half-planes"},{question:"What shape is the feasible region?",shortAnswer:"Always a convex polygon (bounded) or unbounded region.",explanation:"The feasible region is always convex, meaning there are no indentations. It can be bounded (closed polygon) or unbounded (extends to infinity).",hint:"Convex polygon or unbounded region.",level:"intermediate",codeExample:"Bounded: polygon shape, Unbounded: extends to infinity"},{question:"What is a corner point of the feasible region?",shortAnswer:"A vertex where two constraint lines intersect.",explanation:"Corner points are the vertices of the feasible region. They are formed by the intersection of two constraint lines and are the only candidates for optimal solutions.",hint:"Vertex of the feasible region.",level:"intermediate",codeExample:"(0,0), (5,0), (4,2), (0,4) are corner points"},{question:"How do you determine if the feasible region is bounded?",shortAnswer:"If the region is enclosed on all sides by constraints, it's bounded.",explanation:"A bounded feasible region is completely enclosed by constraint lines. An unbounded region extends to infinity in at least one direction.",hint:"Enclosed vs. extending to infinity.",level:"intermediate",codeExample:"Bounded: x+y≤10, x≥0, y≥0; Unbounded: x+y≥5, x≥0, y≥0"},{question:"What happens if the feasible region is empty?",shortAnswer:"The LP problem is infeasible - no solution exists.",explanation:"If constraints are contradictory, the feasible region is empty. There is no point that satisfies all constraints.",hint:"No solution exists.",level:"advanced",codeExample:"x+y≤5 and x+y≥8 → empty feasible region"},{question:"What happens if the feasible region is unbounded?",shortAnswer:"The optimal solution may not exist (unbounded solution).",explanation:"If the feasible region extends to infinity in the direction of optimization, the objective function can improve indefinitely.",hint:"Objective can go to infinity.",level:"advanced",codeExample:"Max Z = x + y, x, y ≥ 0 → unbounded region"},{question:"How do you test if a point is in the feasible region?",shortAnswer:"Substitute the point into ALL constraints and verify each is satisfied.",explanation:"A point is feasible if it satisfies every single constraint. Test each constraint with the point.",hint:"Check all constraints.",level:"intermediate",codeExample:"Check (4,2) in 2x+y≤10 and x+2y≤8"},{question:"What is the relationship between constraints and the feasible region?",shortAnswer:"Each constraint defines a boundary of the feasible region.",explanation:"Constraints are the 'walls' that enclose the feasible region. Each constraint removes points that don't satisfy it.",hint:"Constraints define the boundaries.",level:"intermediate",codeExample:"2x+y≤10 is one boundary of the feasible region"},{question:"How do you identify redundant constraints?",shortAnswer:"Constraints that don't affect the feasible region shape are redundant.",explanation:"If a constraint never forms part of the feasible region boundary, it's redundant. The region would be the same without it.",hint:"Constraint that doesn't change the region.",level:"advanced",codeExample:"x≤10 is redundant if region is x≤5"},{question:"What is a half-plane in LP?",shortAnswer:"The region on one side of a constraint line.",explanation:"Each constraint divides the plane into two half-planes. The feasible side is the half-plane that satisfies the constraint.",hint:"Side of a constraint line.",level:"intermediate",codeExample:"Below 2x+y=10 is one half-plane"},{question:"How do you shade the feasible side of a constraint?",shortAnswer:"Test a point not on the line. If it satisfies the constraint, shade that side.",explanation:"Choose a test point (usually (0,0)). If it satisfies the inequality, the feasible side contains the test point.",hint:"Test a point, shade accordingly.",level:"intermediate",codeExample:"Test (0,0): 0≤10 → shade side with origin"},{question:"What is the difference between feasible and optimal?",shortAnswer:"Feasible means satisfies all constraints; optimal is the best feasible solution.",explanation:"A feasible solution is any point in the feasible region. The optimal solution is the feasible point that gives the best objective value.",hint:"Feasible = valid, Optimal = best valid.",level:"basic",codeExample:"All points in region are feasible; the best one is optimal"},{question:"How do you find the corners of the feasible region?",shortAnswer:"Find intersections of constraint lines that bound the region.",explanation:"Solve pairs of constraint equations to find intersection points. Only intersections that lie in the feasible region are corners.",hint:"Intersections of boundary lines.",level:"advanced",codeExample:"Solve 2x+y=10 and x+2y=8 → (4,2)"},{question:"What is the convexity property of the feasible region?",shortAnswer:"The line segment between any two points in the region is also in the region.",explanation:"Convexity means the feasible region has no indentations. This property is essential for LP's corner-point theorem.",hint:"Region has no indentations.",level:"advanced",codeExample:"If A and B are feasible, all points between them are feasible"}],U=`Topic 3\r
TOPIC 3: DETERMINING THE FEASIBLE REGION\r
========================================\r
\r
INTRODUCTION\r
------------\r
The feasible region is the set of all points that satisfy ALL \r
constraints of a linear programming problem. It represents all \r
possible solutions and is essential for finding the optimal solution.\r
\r
WHAT IS THE FEASIBLE REGION?\r
---------------------------\r
The feasible region is the intersection of all constraint half-planes. \r
It is always convex (no indentations) and can be bounded or unbounded.\r
\r
PROPERTIES\r
----------\r
1. Convex: Line between any two points in the region stays in the region\r
2. Contains all feasible solutions\r
3. Optimal solution at a corner point\r
4. Can be bounded or unbounded\r
\r
HOW TO FIND THE FEASIBLE REGION\r
-------------------------------\r
Step 1: Graph All Constraints\r
- Convert each inequality to equality\r
- Find intercepts and draw lines\r
- Use solid lines for ≤ or ≥\r
- Use dashed lines for < or >\r
\r
Step 2: Shade Half-Planes\r
- Test a point (usually origin)\r
- Shade the side that satisfies the constraint\r
- ≤ → shade below/left\r
- ≥ → shade above/right\r
\r
Step 3: Identify the Overlap\r
- Find where all shaded regions overlap\r
- This is the feasible region\r
- Identify corner points\r
- Check if region is bounded\r
\r
TYPES OF FEASIBLE REGIONS\r
-------------------------\r
Bounded Region:\r
- Enclosed on all sides\r
- Has finite area\r
- Always has a finite optimal solution\r
\r
Unbounded Region:\r
- Extends to infinity\r
- Infinite area\r
- May have no finite optimal solution\r
\r
Empty Region:\r
- No overlap of constraints\r
- Problem is infeasible\r
- No solution exists\r
\r
CORNER POINTS\r
-------------\r
Corner points are where constraint lines intersect and form the \r
vertices of the feasible region. The optimal solution will always \r
be at a corner point.\r
\r
COMMON MISTAKES\r
---------------\r
1. Shading the wrong side\r
2. Missing a constraint\r
3. Not including non-negativity\r
4. Forgetting to test points\r
5. Misidentifying corner points\r
\r
BEST PRACTICES\r
--------------\r
1. Test a point to verify shading\r
2. Check all constraints\r
3. Identify redundant constraints\r
4. Find all corner points\r
5. Verify the region\r
\r
TEACHER'S NOTE\r
--------------\r
The feasible region is the heart of graphical LP. I tell students \r
that finding the feasible region is like finding the 'playground' \r
where all solutions live. Always verify that a point in the feasible \r
region satisfies every single constraint."`,V=()=>{const[c,N]=l.useState("concept"),[a,k]=l.useState({}),[b,E]=l.useState(null),[y,w]=l.useState(null),j=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Two Constraints",problem:`Determine the feasible region for:
2x + y ≤ 10
x + 2y ≤ 8
x ≥ 0, y ≥ 0`,solution:`Feasible region is the shaded area bounded by:
(0,0), (5,0), (4,2), (0,4)`,detailedSolution:`Step 1: Graph each constraint

Constraint 1: 2x + y ≤ 10
- Convert to equality: 2x + y = 10
- Intercepts: (5,0) and (0,10)
- Test (0,0): 0 ≤ 10 ✓ → shade below

Constraint 2: x + 2y ≤ 8
- Convert to equality: x + 2y = 8
- Intercepts: (8,0) and (0,4)
- Test (0,0): 0 ≤ 8 ✓ → shade below

Constraint 3: x ≥ 0 (right of y-axis)
Constraint 4: y ≥ 0 (above x-axis)

Step 2: Find the feasible region
- The feasible region is where all shaded areas overlap
- Corner points: (0,0), (5,0), (4,2), (0,4)

Step 3: Verify the region
- All points in the region satisfy all constraints`},{id:2,title:"Example 2: Three Constraints",problem:`Determine the feasible region for:
x + y ≤ 6
2x + y ≤ 10
x + 2y ≤ 8
x ≥ 0, y ≥ 0`,solution:`Feasible region is the shaded area bounded by:
(0,0), (5,0), (4,2), (0,4)`,detailedSolution:`Step 1: Graph each constraint

Constraint 1: x + y ≤ 6
- Intercepts: (6,0) and (0,6)
- Test (0,0): 0 ≤ 6 ✓ → shade below

Constraint 2: 2x + y ≤ 10
- Intercepts: (5,0) and (0,10)
- Test (0,0): 0 ≤ 10 ✓ → shade below

Constraint 3: x + 2y ≤ 8
- Intercepts: (8,0) and (0,4)
- Test (0,0): 0 ≤ 8 ✓ → shade below

Constraint 4: x ≥ 0, y ≥ 0

Step 2: Find the feasible region
- The feasible region is where all shaded areas overlap
- Corner points: (0,0), (5,0), (4,2), (0,4)

Step 3: Identify redundant constraints
- x + y ≤ 6 is redundant (never binds)
- The feasible region is determined by constraints 2 and 3`},{id:3,title:"Example 3: Minimization with ≥ Constraints",problem:`Determine the feasible region for:
x + y ≥ 4
2x + y ≥ 6
x ≥ 0, y ≥ 0`,solution:"Feasible region is the unbounded region above both lines.",detailedSolution:`Step 1: Graph each constraint

Constraint 1: x + y ≥ 4
- Intercepts: (4,0) and (0,4)
- Test (0,0): 0 ≥ 4 ✗ → shade above

Constraint 2: 2x + y ≥ 6
- Intercepts: (3,0) and (0,6)
- Test (0,0): 0 ≥ 6 ✗ → shade above

Constraint 3: x ≥ 0, y ≥ 0

Step 2: Find the feasible region
- The feasible region is where all shaded areas overlap
- The region is unbounded (extends to infinity)
- Corner points: (3,0), (2,2), (0,4)`},{id:4,title:"Example 4: Mixed Constraints",problem:`Determine the feasible region for:
x + 2y ≤ 10
3x + y ≥ 6
x ≥ 1
y ≥ 0`,solution:"Feasible region is the bounded region between the constraints.",detailedSolution:`Step 1: Graph each constraint

Constraint 1: x + 2y ≤ 10
- Intercepts: (10,0) and (0,5)
- Test (0,0): 0 ≤ 10 ✓ → shade below

Constraint 2: 3x + y ≥ 6
- Intercepts: (2,0) and (0,6)
- Test (0,0): 0 ≥ 6 ✗ → shade above

Constraint 3: x ≥ 1 → shade right of x=1
Constraint 4: y ≥ 0 → shade above x-axis

Step 2: Find the feasible region
- The feasible region is where all shaded areas overlap
- Corner points: (1,0), (2,0), (2,4), (1,4.5)`}],C=[{id:1,title:"Find the Feasible Region",problem:`Find the feasible region for:
3x + 2y ≤ 12
x + y ≤ 5
x ≥ 0, y ≥ 0

List all corner points.`,hint:"Graph each constraint, shade the feasible region, and find the intersection points.",solution:"Corner points: (0,0), (4,0), (2,3), (0,5)"},{id:2,title:"Feasible Region with ≥ Constraints",problem:`Find the feasible region for:
2x + y ≥ 4
x + 3y ≥ 6
x ≥ 0, y ≥ 0

List all corner points.`,hint:"For ≥ constraints, shade above the line. The region is unbounded.",solution:"Corner points: (2,0), (0,4), intersection at (1.2, 1.6)"},{id:3,title:"Feasible Region with Mixed Constraints",problem:`Find the feasible region for:
x + 2y ≤ 8
3x + y ≥ 6
x ≥ 1
y ≥ 0

List all corner points.`,hint:"Graph each constraint carefully. The feasible region is bounded by these constraints.",solution:"Corner points: (1,0), (2,0), (2,3), (1,3.5)"}],g=t=>{k(d=>({...d,[t]:!d[t]}))},u=()=>{const t=[{id:"system1",label:"System 1: Two Constraints",constraints:[{a:2,b:1,c:10,symbol:"≤"},{a:1,b:2,c:8,symbol:"≤"}],region:"bounded"},{id:"system2",label:"System 2: Three Constraints",constraints:[{a:1,b:1,c:6,symbol:"≤"},{a:2,b:1,c:10,symbol:"≤"},{a:1,b:2,c:8,symbol:"≤"}],region:"bounded"},{id:"system3",label:"System 3: ≥ Constraints",constraints:[{a:1,b:1,c:4,symbol:"≥"},{a:2,b:1,c:6,symbol:"≥"}],region:"unbounded"}],[d,p]=l.useState(0),n=t[d];return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Feasible Region Visualizer"}),e.jsxs("div",{className:"mb-4",children:[e.jsx("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",children:"Select System:"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:t.map((i,m)=>e.jsx("button",{onClick:()=>p(m),className:v("px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300",d===m?"bg-blue-600 text-white":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"),children:i.label},i.id))})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsx("div",{children:e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("p",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Constraints:"}),n.constraints.map((i,m)=>e.jsxs("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:[i.a,"x + ",i.b,"y ",i.symbol," ",i.c]},`c-${m}`)),e.jsx("p",{className:"text-sm font-mono text-gray-700 dark:text-gray-300",children:"x ≥ 0, y ≥ 0"}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300 mt-2",children:[e.jsx("span",{className:"font-semibold",children:"Region Type:"})," ",n.region]})]})}),e.jsx("div",{className:"flex justify-center items-center",children:e.jsxs("svg",{viewBox:"0 0 400 400",className:"w-full max-w-sm h-auto",children:[e.jsx("rect",{x:"0",y:"0",width:"400",height:"400",fill:"#f8f9fa",className:"dark:fill-gray-700"}),Array.from({length:10},(i,m)=>e.jsxs("g",{children:[e.jsx("line",{x1:40+m*32,y1:"40",x2:40+m*32,y2:"360",stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"}),e.jsx("line",{x1:"40",y1:40+m*32,x2:"360",y2:40+m*32,stroke:"#e9ecef",strokeWidth:"0.5",className:"dark:stroke-gray-600"})]},`grid-${m}`)),e.jsx("line",{x1:"40",y1:"360",x2:"360",y2:"360",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("line",{x1:"40",y1:"360",x2:"40",y2:"40",stroke:"#333",strokeWidth:"2",className:"dark:stroke-gray-300"}),e.jsx("text",{x:"355",y:"380",textAnchor:"end",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"x"}),e.jsx("text",{x:"25",y:"45",textAnchor:"middle",fontSize:"12",fill:"#333",className:"dark:fill-gray-300",children:"y"}),e.jsx("text",{x:"40",y:"380",textAnchor:"start",fontSize:"10",fill:"#666",className:"dark:fill-gray-400",children:"0"}),Array.from({length:10},(i,m)=>{const x=m,h=40+x*32,r=360-x*32;return e.jsxs("g",{children:[e.jsx("text",{x:h,y:"375",textAnchor:"middle",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:x}),e.jsx("text",{x:"30",y:r+3,textAnchor:"end",fontSize:"8",fill:"#666",className:"dark:fill-gray-400",children:x})]},`scale-${m}`)}),n.constraints.map((i,m)=>{const x=i.c/i.a,h=i.c/i.b,r=["#FF6B6B","#4ECDC4","#FFE66D"],o=r[m%r.length],s=40+Math.min(Math.max(x,0),10)*32,f=360,T=40,F=360-Math.min(Math.max(h,0),10)*32,z=i.symbol==="≤";return e.jsxs("g",{children:[e.jsx("line",{x1:Math.min(Math.max(s,40),360),y1:Math.min(Math.max(f,40),360),x2:Math.min(Math.max(T,40),360),y2:Math.min(Math.max(F,40),360),stroke:o,strokeWidth:"2",strokeDasharray:z?"":"8,4"}),e.jsxs("text",{x:340,y:50+m*20,fontSize:"9",fill:o,children:[i.a,"x + ",i.b,"y ",i.symbol," ",i.c]})]},`line-${m}`)}),d===0&&e.jsx("polygon",{points:"40,360 40,360 200,360 280,200 40,280",fill:"rgba(78, 205, 196, 0.15)",stroke:"none"}),d===1&&e.jsx("polygon",{points:"40,360 40,360 200,360 280,200 40,280",fill:"rgba(78, 205, 196, 0.15)",stroke:"none"}),d===2&&e.jsx("polygon",{points:"40,40 40,360 200,360 240,280 40,200",fill:"rgba(78, 205, 196, 0.15)",stroke:"none"}),d===0&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"40",cy:"360",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"30",y:"375",fontSize:"8",fill:"#FF4757",children:"(0,0)"}),e.jsx("circle",{cx:"200",cy:"360",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"190",y:"375",fontSize:"8",fill:"#FF4757",children:"(5,0)"}),e.jsx("circle",{cx:"240",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"230",y:"275",fontSize:"8",fill:"#FF4757",children:"(4,2)"}),e.jsx("circle",{cx:"40",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"10",y:"275",fontSize:"8",fill:"#FF4757",children:"(0,4)"})]}),d===1&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"40",cy:"360",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"30",y:"375",fontSize:"8",fill:"#FF4757",children:"(0,0)"}),e.jsx("circle",{cx:"200",cy:"360",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"190",y:"375",fontSize:"8",fill:"#FF4757",children:"(5,0)"}),e.jsx("circle",{cx:"240",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"230",y:"275",fontSize:"8",fill:"#FF4757",children:"(4,2)"}),e.jsx("circle",{cx:"40",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"10",y:"275",fontSize:"8",fill:"#FF4757",children:"(0,4)"})]}),d===2&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"120",cy:"360",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"110",y:"375",fontSize:"8",fill:"#FF4757",children:"(3,0)"}),e.jsx("circle",{cx:"240",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"230",y:"275",fontSize:"8",fill:"#FF4757",children:"(2,2)"}),e.jsx("circle",{cx:"40",cy:"280",r:"5",fill:"#FF4757"}),e.jsx("text",{x:"10",y:"275",fontSize:"8",fill:"#FF4757",children:"(0,4)"})]}),e.jsx("text",{x:"200",y:"25",textAnchor:"middle",fontSize:"10",fontWeight:"bold",fill:"#666",className:"dark:fill-gray-400",children:"Feasible Region (Shaded)"}),e.jsxs("g",{transform:"translate(270, 40)",children:[e.jsx("rect",{x:"0",y:"0",width:"90",height:"60",rx:"5",fill:"white",stroke:"#ddd",strokeWidth:"1",className:"dark:fill-gray-700 dark:stroke-gray-600"}),e.jsx("text",{x:"10",y:"18",fontSize:"9",fontWeight:"bold",fill:"#333",className:"dark:fill-gray-300",children:"Legend"}),e.jsx("rect",{x:"10",y:"28",width:"20",height:"10",fill:"rgba(78, 205, 196, 0.3)",stroke:"#4ECDC4",strokeWidth:"1"}),e.jsx("text",{x:"35",y:"37",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"Feasible"}),e.jsx("circle",{cx:"20",cy:"50",r:"4",fill:"#FF4757"}),e.jsx("text",{x:"35",y:"54",fontSize:"8",fill:"#555",className:"dark:fill-gray-400",children:"Corner"})]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Determining the Feasible Region"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to find the feasible region from a system of constraint lines - the intersection of all constraints that contains all possible solutions to an LP problem."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:j.map(t=>e.jsx("button",{onClick:()=>N(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",c===t.id?"bg-purple-600 text-white shadow-lg shadow-purple-200 dark:shadow-purple-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[c==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is the Feasible Region?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"The feasible region is the set of all points that satisfy ALL constraints of a linear programming problem simultaneously. It represents all possible solutions to the problem. The feasible region is always a convex polygon (or unbounded region) formed by the intersection of all constraint half-planes."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Properties"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Intersection of all constraint half-planes"}),e.jsx("li",{children:"Always convex (no indentations)"}),e.jsx("li",{children:"Can be bounded or unbounded"}),e.jsx("li",{children:"Optimal solution at a corner point"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Contains all feasible solutions"}),e.jsx("li",{children:"Limits where optimal solution can be"}),e.jsx("li",{children:"Essential for graphical LP"}),e.jsx("li",{children:"Identifies constraints that matter"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Find the Feasible Region"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1: Graph Constraints"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Plot each constraint as a line"}),e.jsx("li",{children:"Use intercepts or slope-intercept"}),e.jsx("li",{children:"Draw solid lines for ≤ or ≥"}),e.jsxs("li",{children:["Draw dashed lines for ","<"," or ",">"]})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2: Shade Half-Planes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Test a point (usually origin)"}),e.jsx("li",{children:"Shade the feasible side"}),e.jsx("li",{children:"≤ → shade below/left"}),e.jsx("li",{children:"≥ → shade above/right"})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3: Identify Overlap"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Find where all shaded regions overlap"}),e.jsx("li",{children:"This is the feasible region"}),e.jsx("li",{children:"Identify corner points"}),e.jsx("li",{children:"Check if region is bounded"})]})]})]})]}),e.jsx(u,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Finding the Feasible Region"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always test a point to verify shading"}),e.jsx("li",{children:"Use (0,0) when possible"}),e.jsx("li",{children:"Check all constraints are satisfied"}),e.jsx("li",{children:"Look for redundant constraints"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Shading the wrong side"}),e.jsx("li",{children:"Missing a constraint"}),e.jsx("li",{children:"Not including non-negativity"}),e.jsx("li",{children:"Forgetting to test points"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints graphed correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Half-planes shaded correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Feasible region identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Corner points found"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Region checked for bounded/unbounded"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints verified"})]})]})]})]}),c==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>g(t.id),className:"px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300",children:a[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),a[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),c==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:C.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>E(b===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:b===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>w(y===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:y===t.id?"Hide Hint":"Show Hint"})]}),y===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"💡 Tips for Finding the Feasible Region"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Graph carefully:"})," Use intercepts for accuracy"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Test a point:"})," Always verify shading direction"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check all constraints:"})," Don't miss any"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify redundant constraints:"})," Some may not affect the region"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(A,{title:"Determining the Feasible Region FAQs",questions:B})}),e.jsx("div",{className:"mt-8",children:e.jsx(P,{content:U,title:"Determining the Feasible Region",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{note:"The feasible region is the heart of graphical LP. I tell my students that finding the feasible region is like finding the 'playground' where all solutions live. The key insight is that the feasible region is always convex - there are no holes or indentations. This property is what makes LP problems solvable. I encourage students to think of the feasible region as the intersection of all constraints, and to always verify that a point in the feasible region satisfies every single constraint."})})]})})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})),G=[{question:"Why do we evaluate the objective function at corner points?",shortAnswer:"The optimal solution always occurs at a corner point of the feasible region.",explanation:"The Fundamental Theorem of LP states that if an optimal solution exists, there is an optimal solution at a corner point. This limits the search to a finite number of points.",hint:"Optimal at corner points.",level:"basic",codeExample:"Evaluate Z at (0,0), (5,0), (4,2), (0,4)"},{question:"How do you evaluate the objective function at a corner point?",shortAnswer:"Substitute the coordinates into Z = c₁x + c₂y.",explanation:"For each corner point (x, y), calculate Z by multiplying the coefficients by the coordinates and adding them together.",hint:"Substitute into Z equation.",level:"basic",codeExample:"Z(4,2) = 3(4) + 2(2) = 12 + 4 = 16"},{question:"What is the objective function in LP?",shortAnswer:"Z = c₁x + c₂y, where c₁ and c₂ are coefficients representing profit or cost per unit.",explanation:"The objective function represents what you're trying to optimize - maximize profit or minimize cost.",hint:"Expression being optimized.",level:"basic",codeExample:"Z = 3x + 2y (maximize profit)"},{question:"What does the value of Z represent at a corner point?",shortAnswer:"The total profit (or cost) for that particular solution.",explanation:"At a corner point (x, y), Z gives the total objective value. For maximization, higher Z is better. For minimization, lower Z is better.",hint:"Total profit or cost.",level:"intermediate",codeExample:"Z(4,2) = 16 means profit of 16 units"},{question:"How do you select the optimal solution?",shortAnswer:"Choose the corner point with the maximum Z (for maximization) or minimum Z (for minimization).",explanation:"Compare all Z values and select the best one according to the problem's objective.",hint:"Max or min Z value.",level:"basic",codeExample:"Max Z = 16 at (4,2)"},{question:"What happens if two corner points give the same optimal Z?",shortAnswer:"Multiple optimal solutions exist.",explanation:"If two or more corner points give the same optimal Z, the problem has multiple optimal solutions. Any point on the line between them is also optimal.",hint:"Multiple optima exist.",level:"intermediate",codeExample:"Both (4,4) and (0,8) give Z = 8"},{question:"What is the difference between maximizing and minimizing?",shortAnswer:"Maximization finds the highest Z; minimization finds the lowest Z.",explanation:"For maximization, choose the corner with the largest Z. For minimization, choose the corner with the smallest Z.",hint:"Max = highest, Min = lowest.",level:"basic",codeExample:"Max: choose largest, Min: choose smallest"},{question:"What if a corner point is infeasible?",shortAnswer:"It should not be considered for optimization.",explanation:"Only points within the feasible region are valid. If a corner point violates any constraint, it's infeasible and must be excluded.",hint:"Only feasible points matter.",level:"intermediate",codeExample:"Check each corner satisfies all constraints"},{question:"How do you verify the optimal solution?",shortAnswer:"Check that the point satisfies all constraints and no other corner has a better Z.",explanation:"Verify: (1) The point is in the feasible region, (2) No other corner gives a better objective value, (3) The solution makes sense.",hint:"Check constraints and compare Z values.",level:"intermediate",codeExample:"Check (4,2) satisfies 2x+y≤10 and x+2y≤8"},{question:"What is the role of coefficients c₁ and c₂?",shortAnswer:"They represent the contribution to the objective per unit of each variable.",explanation:"In profit maximization, c₁ and c₂ are profits per unit. In cost minimization, they are costs per unit.",hint:"Profit or cost per unit.",level:"intermediate",codeExample:"Z = 40x + 50y means ₹40 per chair, ₹50 per table"},{question:"How do you handle negative coefficients in the objective function?",shortAnswer:"Follow the same evaluation process; negative values may affect which corner is optimal.",explanation:"Negative coefficients indicate costs or losses. The evaluation method is the same, but the optimal solution may be different.",hint:"Same method, different result.",level:"advanced",codeExample:"Z = -2x + 3y → may minimize x, maximize y"},{question:"What is the difference between feasible and optimal?",shortAnswer:"Feasible means satisfies constraints; optimal means best objective value among feasible solutions.",explanation:"A feasible solution is any point in the feasible region. The optimal solution is the best feasible solution according to the objective.",hint:"Feasible = valid, Optimal = best valid.",level:"basic",codeExample:"All corner points are feasible; the one with best Z is optimal"},{question:"How do you find the optimal solution when there are multiple optimal solutions?",shortAnswer:"Any optimal solution is acceptable; choose based on other criteria.",explanation:"When multiple optimal solutions exist, all give the same objective value. Decision-makers can choose based on other factors like risk, sustainability, or preference.",hint:"All optimal solutions give same Z.",level:"advanced",codeExample:"Both (4,4) and (0,8) give Z = 8; choose based on other factors"},{question:"What is the significance of the objective function line?",shortAnswer:"It represents the direction of optimization and helps identify the optimal corner.",explanation:"The objective function line Z = c₁x + c₂y can be moved parallel to itself. The last corner it touches is optimal for maximization.",hint:"Direction of optimization.",level:"advanced",codeExample:"Move Z = 3x + 2y outward to find optimal corner"}],_=`TOPIC 4: EVALUATING THE OBJECTIVE FUNCTION AT CORNER POINTS\r
============================================================\r
\r
INTRODUCTION\r
------------\r
Evaluating the objective function at corner points is the final step \r
in solving LP problems graphically. The optimal solution will always \r
be at a corner point of the feasible region.\r
\r
WHY EVALUATE AT CORNER POINTS?\r
-----------------------------\r
The Fundamental Theorem of LP states: If an optimal solution exists, \r
there is an optimal solution at a corner point of the feasible region. \r
This theorem limits our search to a finite number of points.\r
\r
STEPS TO EVALUATE\r
-----------------\r
Step 1: List all corner points\r
Step 2: Calculate Z at each point\r
Step 3: Compare values\r
Step 4: Select optimal solution\r
\r
OBJECTIVE FUNCTION\r
------------------\r
General form: Z = c₁x + c₂y\r
- For maximization: choose highest Z\r
- For minimization: choose lowest Z\r
\r
EVALUATION PROCESS\r
------------------\r
For each corner point (x, y):\r
Z = c₁x + c₂y\r
\r
EXAMPLE\r
-------\r
Problem: Maximize Z = 3x + 2y\r
Corner points: (0,0), (5,0), (4,2), (0,4)\r
\r
Evaluations:\r
Z(0,0) = 3(0) + 2(0) = 0\r
Z(5,0) = 3(5) + 2(0) = 15\r
Z(4,2) = 3(4) + 2(2) = 16\r
Z(0,4) = 3(0) + 2(4) = 8\r
\r
Optimal: (4,2) with Z = 16\r
\r
SPECIAL CASES\r
-------------\r
Multiple Optimal Solutions:\r
- When two corner points give the same Z\r
- Any point on the line between them is also optimal\r
\r
Infeasible Corners:\r
- Some intersection points may violate constraints\r
- Only evaluate points in the feasible region\r
\r
COMMON MISTAKES\r
---------------\r
1. Missing a corner point\r
2. Arithmetic errors in calculations\r
3. Not checking if point is feasible\r
4. Confusing max with min\r
\r
BEST PRACTICES\r
--------------\r
1. List all corner points systematically\r
2. Create a table of values\r
3. Double-check arithmetic\r
4. Verify the optimal point is feasible\r
5. Check for multiple optima\r
\r
TEACHER'S NOTE\r
--------------\r
Evaluating corner points is where LP becomes decision-making. \r
Create a table showing each corner and its Z value - this visual \r
comparison makes it easy to identify the optimal solution."`,$=()=>{const[c,N]=l.useState("concept"),[a,k]=l.useState({}),[b,E]=l.useState(null),[y,w]=l.useState(null),j=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],S=[{id:1,title:"Example 1: Maximization with Two Corner Points",problem:`Maximize Z = 3x + 2y
Subject to:
2x + y ≤ 10
x + 2y ≤ 8
x ≥ 0, y ≥ 0

Corner points: (0,0), (5,0), (4,2), (0,4)`,solution:"Optimal at (4,2) with Z = 16",detailedSolution:`Step 1: Identify corner points
(0,0), (5,0), (4,2), (0,4)

Step 2: Evaluate Z at each corner point

Z(0,0) = 3(0) + 2(0) = 0

Z(5,0) = 3(5) + 2(0) = 15

Z(4,2) = 3(4) + 2(2) = 12 + 4 = 16

Z(0,4) = 3(0) + 2(4) = 8

Step 3: Compare values
Values: 0, 15, 16, 8
Maximum is 16 at (4,2)

Step 4: State optimal solution
Optimal solution: x = 4, y = 2
Maximum Z = 16`},{id:2,title:"Example 2: Minimization with Three Constraints",problem:`Minimize Z = 4x + 3y
Subject to:
x + y ≥ 6
2x + y ≥ 8
x + 2y ≥ 10
x ≥ 0, y ≥ 0

Corner points: (0,8), (2,4), (4,3), (10,0)`,solution:"Optimal at (4,3) with Z = 25",detailedSolution:`Step 1: Identify corner points
(0,8), (2,4), (4,3), (10,0)

Step 2: Evaluate Z at each corner point

Z(0,8) = 4(0) + 3(8) = 24

Z(2,4) = 4(2) + 3(4) = 8 + 12 = 20

Z(4,3) = 4(4) + 3(3) = 16 + 9 = 25

Z(10,0) = 4(10) + 3(0) = 40

Step 3: Compare values
Values: 24, 20, 25, 40
Minimum is 20 at (2,4)

Step 4: State optimal solution
Optimal solution: x = 2, y = 4
Minimum Z = 20`},{id:3,title:"Example 3: Multiple Optimal Solutions",problem:`Maximize Z = x + y
Subject to:
x + y ≤ 8
2x + y ≤ 12
x ≥ 0, y ≥ 0

Corner points: (0,0), (6,0), (4,4), (0,8)`,solution:"Multiple optimal solutions: (4,4) and (0,8) both give Z = 8",detailedSolution:`Step 1: Identify corner points
(0,0), (6,0), (4,4), (0,8)

Step 2: Evaluate Z at each corner point

Z(0,0) = 0 + 0 = 0

Z(6,0) = 6 + 0 = 6

Z(4,4) = 4 + 4 = 8

Z(0,8) = 0 + 8 = 8

Step 3: Compare values
Values: 0, 6, 8, 8
Maximum is 8 at (4,4) and (0,8)

Step 4: State optimal solution
Multiple optimal solutions:
(4,4) and (0,8) both give Z = 8
Any point on the line between them is also optimal`},{id:4,title:"Example 4: Real-World Profit Maximization",problem:`A company produces chairs (x) and tables (y). Profit: Chair ₹40, Table ₹50.
Constraints:
2x + 3y ≤ 120 (Labor)
3x + 2y ≤ 90 (Wood)
x ≥ 0, y ≥ 0

Corner points: (0,0), (30,0), (18,24), (0,40)
Maximize Z = 40x + 50y`,solution:"Optimal at (0,40) with Z = 2000",detailedSolution:`Step 1: Identify corner points
(0,0), (30,0), (18,24), (0,40)

Step 2: Evaluate profit at each corner point

Z(0,0) = 40(0) + 50(0) = 0

Z(30,0) = 40(30) + 50(0) = 1200

Z(18,24) = 40(18) + 50(24) = 720 + 1200 = 1920

Z(0,40) = 40(0) + 50(40) = 2000

Step 3: Compare values
Values: 0, 1200, 1920, 2000
Maximum is 2000 at (0,40)

Step 4: State optimal solution
Optimal solution: x = 0 chairs, y = 40 tables
Maximum profit = ₹2000`}],C=[{id:1,title:"Maximize Profit",problem:`Maximize Z = 5x + 3y
Corner points: (0,0), (4,0), (2,3), (0,5)

Find the optimal solution.`,hint:"Evaluate Z at each corner point and choose the maximum.",solution:"Optimal at (2,3) with Z = 19"},{id:2,title:"Minimize Cost",problem:`Minimize Z = 2x + 4y
Corner points: (0,6), (3,3), (6,0)

Find the optimal solution.`,hint:"Evaluate Z at each corner point and choose the minimum.",solution:"Optimal at (6,0) with Z = 12"},{id:3,title:"Maximize with Multiple Optima",problem:`Maximize Z = 2x + 3y
Corner points: (0,0), (5,0), (3,4), (0,6)

Find all optimal solutions.`,hint:"Evaluate Z at each corner. If two give the same value, both are optimal.",solution:"Optimal at (3,4) and (0,6) both give Z = 18"}],g=t=>{k(d=>({...d,[t]:!d[t]}))},u=()=>{const[t,d]=l.useState(3),[p,n]=l.useState(2),[i,m]=l.useState([{x:0,y:0},{x:5,y:0},{x:4,y:2},{x:0,y:4}]),x=(s,f)=>t*s+p*f,h=i.map((s,f)=>({...s,z:x(s.x,s.y),label:`(${s.x}, ${s.y})`})),r=Math.max(...h.map(s=>s.z)),o=Math.min(...h.map(s=>s.z));return e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4",children:"Interactive Objective Function Evaluator"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-medium text-gray-700 dark:text-gray-300 mb-3",children:["Z = ",t,"x + ",p,"y"]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient c₁ (x)"}),e.jsx("input",{type:"range",min:"0",max:"10",value:t,onChange:s=>d(Number(s.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:t})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-medium text-gray-600 dark:text-gray-400",children:"Coefficient c₂ (y)"}),e.jsx("input",{type:"range",min:"0",max:"10",value:p,onChange:s=>n(Number(s.target.value)),className:"w-full"}),e.jsx("span",{className:"text-sm text-gray-600 dark:text-gray-400",children:p})]})]}),e.jsxs("div",{className:"mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Maximum Z:"})," ",r]}),e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"Minimum Z:"})," ",o]})]})]}),e.jsx("div",{children:e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h5",{className:"text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2",children:"Corner Point Evaluations"}),e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-gray-600 dark:text-gray-400",children:[e.jsx("th",{className:"text-left py-1",children:"Point"}),e.jsxs("th",{className:"text-left py-1",children:["Z = ",t,"x + ",p,"y"]}),e.jsx("th",{className:"text-left py-1",children:"Status"})]})}),e.jsx("tbody",{children:h.map((s,f)=>e.jsxs("tr",{className:v(s.z===r?"bg-green-100 dark:bg-green-900/30":"",s.z===o&&s.z!==r?"bg-red-100 dark:bg-red-900/30":""),children:[e.jsx("td",{className:"py-1 font-mono text-gray-700 dark:text-gray-300",children:s.label}),e.jsx("td",{className:"py-1 font-mono text-gray-700 dark:text-gray-300",children:s.z}),e.jsxs("td",{className:"py-1",children:[s.z===r&&e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓ Max"}),s.z===o&&s.z!==r&&e.jsx("span",{className:"text-red-600 dark:text-red-400",children:"Min"})]})]},f))})]})]})})]})]})};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Evaluating the Objective Function at Corner Points"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to find the optimal solution by evaluating the objective function at each corner point of the feasible region."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:j.map(t=>e.jsx("button",{onClick:()=>N(t.id),className:v("px-6 py-2 rounded-lg font-medium transition-all duration-300",c===t.id?"bg-orange-600 text-white shadow-lg shadow-orange-200 dark:shadow-orange-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[c==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is Objective Function Evaluation?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Objective function evaluation is the process of calculating the value of the objective function Z = c₁x + c₂y at each corner point of the feasible region. By comparing these values, we can identify which corner point gives the maximum (for maximization) or minimum (for minimization) objective value."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Concepts"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Optimal solution at a corner point"}),e.jsx("li",{children:"Evaluate Z at each corner point"}),e.jsx("li",{children:"Compare values to find max/min"}),e.jsx("li",{children:"Multiple optimal solutions possible"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Why It Matters"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Finds the optimal solution"}),e.jsx("li",{children:"Identifies best decision"}),e.jsx("li",{children:"Reveals multiple optima"}),e.jsx("li",{children:"Essential for LP solving"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"How to Evaluate the Objective Function"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 1: List Corners"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Identify all corner points"}),e.jsx("li",{children:"List coordinates (x, y)"}),e.jsx("li",{children:"Include origin if applicable"})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 2: Calculate Z"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Substitute each point into Z"}),e.jsx("li",{children:"Z = c₁x + c₂y"}),e.jsx("li",{children:"Show all calculations"})]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Step 3: Compare & Select"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1",children:[e.jsx("li",{children:"Compare all Z values"}),e.jsx("li",{children:"Select max or min"}),e.jsx("li",{children:"Identify optimal point"})]})]})]})]}),e.jsx(u,{}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Evaluating Objective Functions"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Be systematic - evaluate all corners"}),e.jsx("li",{children:"Check arithmetic carefully"}),e.jsx("li",{children:"Look for multiple optima"}),e.jsx("li",{children:"Verify optimal point is feasible"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Missing a corner point"}),e.jsx("li",{children:"Arithmetic errors in calculations"}),e.jsx("li",{children:"Not checking if point is feasible"}),e.jsx("li",{children:"Confusing max with min"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All corner points listed"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Each point evaluated in Z"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All calculations checked"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Values compared correctly"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Max or min correctly identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Optimal solution verified"})]})]})]})]}),c==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:S.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>g(t.id),className:"px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all duration-300",children:a[t.id]?"Hide Detailed Steps":"Show Detailed Steps"})}),a[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),c==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:C.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>E(b===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:b===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>w(y===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:y===t.id?"Hide Hint":"Show Hint"})]}),y===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),b===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800",children:[e.jsx("h4",{className:"font-semibold text-orange-700 dark:text-orange-400 mb-2",children:"💡 Tips for Evaluating Objective Functions"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Be systematic:"})," List all corner points clearly"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check arithmetic:"})," Recalculate to avoid errors"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Look for patterns:"})," Multiple optima when values tie"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify feasibility:"})," Ensure each point satisfies all constraints"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(A,{title:"Evaluating Objective Function FAQs",questions:G})}),e.jsx("div",{className:"mt-8",children:e.jsx(P,{content:_,title:"Evaluating the Objective Function at Corner Points",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(I,{note:"Evaluating the objective function at corner points is where LP becomes decision-making. I tell my students that this step is like 'shopping' - you check the price (Z value) at each store (corner point) and choose the best deal. The key is to be systematic and check every corner point, because the optimal solution is always hiding at one of them. I encourage students to create a table showing each corner point and its Z value - this visual comparison makes it easy to identify the optimal solution."})})]})})},te=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));export{Y as T,J as a,X as b,ee as c,te as d};
