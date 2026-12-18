import{b as r,j as e,a9 as g}from"./vendor-react-core-ChRuzK86.js";import{F as b,P as y,T as f}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const v=[{question:"What is a product-mix problem in linear programming?",shortAnswer:"A product-mix problem determines the optimal quantity of each product to produce to maximize profit given limited resources.",explanation:"Product-mix problems help companies decide how much of each product to manufacture when resources like labor, materials, and machine time are limited. The goal is to maximize total profit while respecting resource constraints.",hint:"Think about choosing the right combination of products.",level:"basic",codeExample:`Maximize Z = 40x + 50y
Subject to: 2x + 3y ≤ 120, 3x + 2y ≤ 90, x, y ≥ 0`},{question:"What are the key components of a product-mix LP problem?",shortAnswer:"Decision variables, objective function, resource constraints, and non-negativity constraints.",explanation:"Decision variables represent quantities of each product. The objective function (usually profit maximization) uses per-unit profits. Resource constraints limit production based on available resources. Non-negativity ensures production quantities aren't negative.",hint:"Variables, objective, constraints, non-negativity.",level:"basic",codeExample:"Variables: x, y; Objective: Max Z = c₁x + c₂y; Constraints: a₁x + a₂y ≤ b₁; Non-negativity: x, y ≥ 0"},{question:"How do you formulate the objective function in a product-mix problem?",shortAnswer:"Maximize Z = (profit per unit of product 1) × (units of product 1) + (profit per unit of product 2) × (units of product 2) + ...",explanation:"The objective function sums the profit contribution from each product. Each term is the per-unit profit multiplied by the quantity produced of that product.",hint:"Sum of profits from all products.",level:"basic",codeExample:"Maximize Z = 40x + 50y (where x and y are units of two products)"},{question:"What are resource constraints in product-mix problems?",shortAnswer:"Resource constraints limit production based on available resources like labor hours, materials, and machine capacity.",explanation:"Each resource constraint has the form: (resource used per unit of product 1) × (units of product 1) + (resource used per unit of product 2) × (units of product 2) ≤ available resource.",hint:"Limited resources restrict production.",level:"basic",codeExample:"Labor: 2x + 3y ≤ 120 (hours), Materials: 3x + 2y ≤ 90 (units)"},{question:"Why are non-negativity constraints important in product-mix problems?",shortAnswer:"Non-negativity constraints ensure production quantities cannot be negative, which is realistic for real-world production.",explanation:"Production quantities must be zero or positive. Negative production doesn't make sense in real-world scenarios. These constraints also restrict the feasible region to the first quadrant.",hint:"Production can't be negative.",level:"basic",codeExample:"x ≥ 0, y ≥ 0"},{question:"What is the difference between a product-mix problem and other LP problems?",shortAnswer:"Product-mix problems specifically focus on choosing quantities of multiple products to maximize profit with resource constraints.",explanation:"While all LP problems optimize an objective subject to constraints, product-mix problems have a distinct structure: variables are product quantities, the objective is profit maximization, and constraints are resource limitations.",hint:"Products, resources, profit.",level:"intermediate",codeExample:`Product-mix: Max profit with resource constraints
Other LP: Could be cost minimization, transportation, etc.`},{question:"How do you identify decision variables in a product-mix problem?",shortAnswer:"Decision variables are the quantities of each product to be produced.",explanation:"Read the problem carefully to identify what you're being asked to decide. Usually, it's 'how many of each product to produce.' These quantities become your variables.",hint:"What are you trying to decide?",level:"basic",codeExample:"Let x = number of chairs, y = number of tables"},{question:"What does the coefficient of a variable in the objective function represent?",shortAnswer:"The coefficient represents the profit (or cost) per unit of that product.",explanation:"In a maximization problem, the coefficient is the profit per unit. In a minimization problem, it would be the cost per unit. These coefficients are typically given in the problem statement.",hint:"Profit or cost per unit.",level:"intermediate",codeExample:"In Z = 40x + 50y, 40 is the profit per unit of x, 50 is the profit per unit of y"},{question:"What does the coefficient of a variable in a resource constraint represent?",shortAnswer:"The coefficient represents the amount of that resource required to produce one unit of that product.",explanation:"Each coefficient in a constraint shows how much of a specific resource (labor, material, etc.) is consumed by producing one unit of a product.",hint:"Resource usage per unit.",level:"intermediate",codeExample:"In 2x + 3y ≤ 120, 2 is labor hours per unit of x, 3 is labor hours per unit of y"},{question:"What is the feasible region in a product-mix problem?",shortAnswer:"The feasible region is the set of all production quantities that satisfy all resource and non-negativity constraints.",explanation:"Any point in the feasible region represents a possible production plan that doesn't exceed resource limits. The optimal solution will be at a corner point of this region.",hint:"All possible production plans.",level:"intermediate",codeExample:"Region where 2x + 3y ≤ 120, 3x + 2y ≤ 90, x ≥ 0, y ≥ 0"},{question:"What happens if a product-mix problem has no feasible solution?",shortAnswer:"The problem becomes infeasible, meaning no production plan satisfies all constraints.",explanation:"This can happen if constraints are contradictory or if resource requirements exceed available resources. The problem must be reformulated.",hint:"No solution exists.",level:"advanced",codeExample:"If x + y ≤ 5 and x + y ≥ 8, no feasible solution exists"},{question:"How do you interpret the optimal solution of a product-mix problem?",shortAnswer:"The optimal solution tells you how many of each product to produce and the maximum profit achievable.",explanation:"The optimal values of variables give the production quantities. The objective value gives the maximum profit. You should also check resource utilization.",hint:"What to produce and how much profit.",level:"intermediate",codeExample:"Optimal: x = 24, y = 24, Z = ₹2,160"},{question:"What is the role of resources in product-mix problems?",shortAnswer:"Resources limit production and determine which product mixes are feasible.",explanation:"Each product consumes resources. Limited resources mean you can't produce unlimited quantities. Resources are the 'constraints' that shape the feasible region.",hint:"Resources constrain production.",level:"basic",codeExample:"Labor, materials, machine time, budget all act as resources"},{question:"How do you handle multiple resources in a product-mix problem?",shortAnswer:"Each resource becomes a separate constraint in the LP formulation.",explanation:"For each resource, write a constraint that sums the resource usage across all products and limits it to the available amount. This creates a system of constraints.",hint:"One constraint per resource.",level:"intermediate",codeExample:"Labor: 2x + 3y ≤ 120, Materials: 3x + 2y ≤ 90"},{question:"What is a binding constraint in a product-mix problem?",shortAnswer:"A binding constraint is one that is fully utilized at the optimal solution (slack = 0).",explanation:"At the optimal production mix, one or more resources will be fully used. These binding constraints represent bottlenecks that limit production.",hint:"Resource fully used.",level:"intermediate",codeExample:"If labor: 2x + 3y = 120 at optimal, labor is binding"},{question:"What is slack in a product-mix problem?",shortAnswer:"Slack is the amount of a resource that remains unused at the optimal solution.",explanation:"Slack = Available resource - Used resource. A positive slack indicates the resource is not a constraint. Zero slack means the resource is binding.",hint:"Unused resource capacity.",level:"intermediate",codeExample:"If 100 hours available and 80 used, slack = 20 hours"},{question:"What is the economic meaning of shadow prices in product-mix problems?",shortAnswer:"Shadow prices indicate how much profit would increase if one more unit of a resource were available.",explanation:"For binding constraints, the shadow price tells you the maximum amount you should be willing to pay for additional resources.",hint:"Value of additional resources.",level:"advanced",codeExample:"Shadow price = ₹2/hour means each extra hour adds ₹2 to profit"},{question:"Can product-mix problems have multiple optimal solutions?",shortAnswer:"Yes, when the objective function is parallel to a binding constraint, multiple production mixes give the same profit.",explanation:"When the profit per unit ratios are the same as the resource usage ratios, different combinations of products yield the same profit.",hint:"Same profit from different mixes.",level:"advanced",codeExample:"If profit ratio equals resource usage ratio, multiple solutions exist"},{question:"What is a redundant constraint in a product-mix problem?",shortAnswer:"A redundant constraint doesn't affect the feasible region or optimal solution.",explanation:"If a resource is so abundant that it's never fully used, its constraint is redundant and can be removed without changing the solution.",hint:"Constraint that doesn't matter.",level:"advanced",codeExample:"If materials are abundant, material constraint is redundant"},{question:"How do you formulate a product-mix problem with three or more products?",shortAnswer:"Extend the two-variable formulation by adding variables and corresponding terms in the objective and constraints.",explanation:"For three products, you'd have variables x, y, z. The objective becomes Z = c₁x + c₂y + c₃z. Each constraint adds coefficients for z.",hint:"Add variables and terms.",level:"advanced",codeExample:`Max Z = 40x + 50y + 30z
Subject to: 2x + 3y + 1z ≤ 120, 3x + 2y + 2z ≤ 90`},{question:"What is the difference between product-mix and resource allocation problems?",shortAnswer:"Product-mix problems focus on choosing product quantities; resource allocation focuses on assigning resources to different uses.",explanation:"Product-mix: decide how many of each product. Resource allocation: decide how to distribute available resources among competing activities or departments.",hint:"Products vs. resources.",level:"intermediate",codeExample:`Product-mix: how many chairs and tables
Resource allocation: how to allocate budget to departments`},{question:"Why is it important to consider integer constraints in product-mix problems?",shortAnswer:"Some products must be produced in whole units, requiring integer programming.",explanation:"If products are discrete items (like chairs, tables, cars), fractional solutions may not be feasible. Integer programming ensures whole units.",hint:"Can't produce half a chair.",level:"advanced",codeExample:"x, y must be integers (whole numbers)"},{question:"What is the role of sensitivity analysis in product-mix problems?",shortAnswer:"Sensitivity analysis examines how changes in parameters affect the optimal product mix.",explanation:"It answers questions like: What if profit changes? What if resource availability changes? This helps managers make decisions under uncertainty.",hint:"How changes affect the solution.",level:"advanced",codeExample:"How much can profit change before the product mix changes?"},{question:"How do you handle product-mix problems with multiple production stages?",shortAnswer:"Create constraints for each production stage based on resource usage at that stage.",explanation:"If products go through multiple stages (assembly, painting, packaging), each stage has separate resource constraints.",hint:"One constraint per stage.",level:"advanced",codeExample:"Assembly: 2x + 3y ≤ 100, Painting: 1x + 2y ≤ 80"},{question:"What is the relationship between product-mix and profit maximization?",shortAnswer:"Product-mix problems are typically profit maximization problems with resource constraints.",explanation:"The objective is to maximize total profit by choosing the right product mix. Resources limit what's achievable.",hint:"Max profit with limited resources.",level:"basic",codeExample:"Maximize Z = profit contribution from all products"},{question:"How do you identify the optimal product mix from a graph?",shortAnswer:"The optimal mix is at the corner point of the feasible region that gives the highest profit.",explanation:"Graph all constraints, find the feasible region, evaluate profit at each corner point, and choose the highest value.",hint:"Highest profit corner point.",level:"intermediate",codeExample:"Evaluate Z at (0,0), (30,0), (18,24), (0,40)"},{question:"What is the practical importance of product-mix problems in business?",shortAnswer:"They help businesses make data-driven production decisions that maximize profitability.",explanation:"Product-mix problems guide managers on what to produce and in what quantities, ensuring the best use of limited resources.",hint:"Guide production decisions.",level:"basic",codeExample:"What products to produce and how many."},{question:"How do market demand constraints affect product-mix problems?",shortAnswer:"Market demand adds upper bounds on production quantities.",explanation:"You can't sell more than the market demands, so constraints like x ≤ demand_x and y ≤ demand_y must be included.",hint:"Can't exceed market demand.",level:"intermediate",codeExample:"x ≤ 100, y ≤ 80 (demand constraints)"},{question:"What is the difference between maximizing profit and maximizing revenue?",shortAnswer:"Profit = Revenue - Cost; Revenue is total sales without considering costs.",explanation:"Some problems maximize revenue when costs are fixed. Others maximize profit when costs vary with production.",hint:"Profit accounts for costs.",level:"intermediate",codeExample:`Revenue: Max R = 100x + 80y
Profit: Max Z = (100-60)x + (80-50)y`},{question:"How do you handle minimum production requirements in product-mix problems?",shortAnswer:"Add minimum constraints like x ≥ min_x to ensure minimum production levels.",explanation:"Some products must be produced to meet contracts, maintain market presence, or utilize resources.",hint:"Minimum production requirements.",level:"intermediate",codeExample:"x ≥ 20 (minimum chairs to produce)"},{question:"What is the impact of storage constraints on product-mix problems?",shortAnswer:"Storage constraints limit how much inventory can be held, adding upper bounds on production.",explanation:"If storage space is limited, you may not be able to produce more than you can store, even if resources allow.",hint:"Limited storage capacity.",level:"advanced",codeExample:"x + y ≤ 50 (total storage capacity)"}],j=`TOPIC 0: PRODUCT-MIX PROBLEMS\r
=============================\r
\r
INTRODUCTION\r
------------\r
Product-mix problems are the foundation of linear programming. They help \r
businesses decide how much of each product to produce to maximize profit \r
while respecting resource limitations.\r
\r
WHAT IS A PRODUCT-MIX PROBLEM?\r
------------------------------\r
A product-mix problem determines the optimal combination of products to \r
manufacture given limited resources like labor, materials, and machine time.\r
\r
KEY COMPONENTS\r
--------------\r
1. Decision Variables:\r
   - Quantities of each product to produce\r
   - Example: x = number of chairs, y = number of tables\r
\r
2. Objective Function:\r
   - Maximize total profit\r
   - Z = (profit/unit of product 1) × (units of product 1) + ...\r
\r
3. Resource Constraints:\r
   - Each resource has a constraint\r
   - (usage/unit of product 1) × (units of product 1) + ... ≤ available\r
\r
4. Non-Negativity Constraints:\r
   - x ≥ 0, y ≥ 0\r
\r
GENERAL FORM\r
------------\r
Maximize Z = c₁x₁ + c₂x₂ + ... + cₙxₙ\r
\r
Subject to:\r
a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)\r
a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)\r
...\r
x₁, x₂, ..., xₙ ≥ 0\r
\r
STEPS TO FORMULATE\r
------------------\r
1. Read the problem carefully\r
2. Identify decision variables\r
3. Identify the objective (what to maximize)\r
4. List all resource constraints\r
5. Add non-negativity constraints\r
6. Write the LP formulation\r
\r
EXAMPLE\r
-------\r
Problem: A factory produces chairs and tables. Each chair requires 2 labor \r
hours and 3 units of wood. Each table requires 3 labor hours and 2 units \r
of wood. Available: 120 labor hours and 90 wood units. Profit: Chair ₹40, \r
Table ₹50.\r
\r
Solution:\r
Let x = chairs, y = tables\r
Maximize Z = 40x + 50y\r
Subject to:\r
2x + 3y ≤ 120 (Labor)\r
3x + 2y ≤ 90 (Wood)\r
x, y ≥ 0\r
\r
INTERPRETATION\r
--------------\r
Optimal: x = 24, y = 24, Z = ₹2,160\r
- Produce 24 chairs and 24 tables\r
- Maximum profit = ₹2,160\r
- Both resources are fully utilized\r
\r
KEY TERMS\r
---------\r
• Binding Constraint: Resource fully used (slack = 0)\r
• Slack: Unused resource capacity\r
• Shadow Price: Value of additional resources\r
• Feasible Region: All possible production plans\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting to include all resources\r
2. Mixing up coefficients in constraints\r
3. Missing non-negativity constraints\r
4. Using wrong units\r
5. Not verifying the solution\r
\r
BEST PRACTICES\r
--------------\r
1. Clearly define variables with units\r
2. Check coefficients carefully\r
3. Include all relevant constraints\r
4. Verify non-negativity\r
5. Check consistency of units\r
6. Validate the solution\r
\r
TEACHER'S NOTE\r
--------------\r
Product-mix problems are the foundation of LP formulation. Once students \r
master these, they can apply the same logic to more complex LP problems. \r
Encourage practice in translating word problems into mathematical \r
formulations."`,w=()=>{const[i,l]=r.useState("concept"),[s,d]=r.useState(!1),n=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],c=[{title:"Example 1: Furniture Factory",problem:"A furniture factory produces chairs and tables. Each chair requires 2 hours of labor and 3 units of wood. Each table requires 3 hours of labor and 2 units of wood. The factory has 120 labor hours and 90 wood units available daily. Profit per chair is ₹40 and per table is ₹50.",solution:`Let x = number of chairs, y = number of tables
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120 (Labor)
3x + 2y ≤ 90 (Wood)
x, y ≥ 0`},{title:"Example 2: Bakery Products",problem:"A bakery produces cakes and pastries. Each cake requires 2 kg flour and 3 hours labor. Each pastry requires 1 kg flour and 2 hours labor. The bakery has 200 kg flour and 150 hours labor available. Profit per cake is ₹600 and per pastry is ₹400.",solution:`Let x = number of cakes, y = number of pastries
Maximize Z = 600x + 400y
Subject to:
2x + y ≤ 200 (Flour)
3x + 2y ≤ 150 (Labor)
x, y ≥ 0`},{title:"Example 3: Electronics Assembly",problem:"A company assembles two types of electronic devices: Standard and Premium. Standard requires 2 hours of assembly and 1 hour of testing. Premium requires 3 hours of assembly and 2 hours of testing. Available: 180 assembly hours and 100 testing hours daily. Profit: Standard ₹500, Premium ₹800.",solution:`Let x = Standard units, y = Premium units
Maximize Z = 500x + 800y
Subject to:
2x + 3y ≤ 180 (Assembly)
x + 2y ≤ 100 (Testing)
x, y ≥ 0`},{title:"Example 4: Agricultural Products",problem:"A farmer grows wheat and corn. Wheat requires 2 acres and 3 hours of labor per unit. Corn requires 3 acres and 2 hours of labor per unit. Available: 100 acres and 120 labor hours. Profit: Wheat ₹8,000/unit, Corn ₹10,000/unit.",solution:`Let x = units of wheat, y = units of corn
Maximize Z = 8000x + 10000y
Subject to:
2x + 3y ≤ 100 (Land)
3x + 2y ≤ 120 (Labor)
x, y ≥ 0`}];return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Product-Mix Problems"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to formulate and solve product-mix problems using linear programming to maximize profit with limited resources."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:n.map(a=>e.jsx("button",{onClick:()=>l(a.id),className:g("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===a.id?"bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:a.label},a.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Product-Mix Problem?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A product-mix problem is a type of linear programming problem where a company decides how much of each product to produce to maximize profit, given limited resources such as labor, materials, and machine time."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Components"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Decision variables (product quantities)"}),e.jsx("li",{children:"Objective function (profit maximization)"}),e.jsx("li",{children:"Resource constraints (limited resources)"}),e.jsx("li",{children:"Non-negativity constraints"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Real-World Applications"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Manufacturing production planning"}),e.jsx("li",{children:"Agricultural crop selection"}),e.jsx("li",{children:"Retail inventory management"}),e.jsx("li",{children:"Service industry resource allocation"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps to Formulate a Product-Mix Problem"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Define decision variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🎯"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Formulate objective function"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify resource constraints"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Add non-negativity constraints"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"General Form of Product-Mix Problem"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 font-mono text-sm",children:e.jsxs("div",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("p",{className:"font-bold text-blue-600 dark:text-blue-400",children:"Objective:"}),e.jsx("p",{className:"ml-4",children:"Maximize Z = c₁x₁ + c₂x₂ + ... + cₙxₙ"}),e.jsx("p",{className:"font-bold text-green-600 dark:text-green-400 mt-2",children:"Subject to:"}),e.jsx("p",{className:"ml-4",children:"a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)"}),e.jsx("p",{className:"ml-4",children:"a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)"}),e.jsx("p",{className:"ml-4",children:"..."}),e.jsx("p",{className:"ml-4",children:"aₘ₁x₁ + aₘ₂x₂ + ... + aₘₙxₙ ≤ bₘ (Resource m)"}),e.jsx("p",{className:"ml-4 font-bold",children:"x₁, x₂, ..., xₙ ≥ 0"})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Product-Mix Problems"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Always identify all resources first"}),e.jsx("li",{children:"Check units are consistent"}),e.jsx("li",{children:"Include all relevant constraints"}),e.jsx("li",{children:"Verify non-negativity is appropriate"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting to include all resources"}),e.jsx("li",{children:"Mixing up coefficients"}),e.jsx("li",{children:"Missing non-negativity constraints"}),e.jsx("li",{children:"Using wrong units of measurement"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Variables clearly defined"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Objective function correctly formulated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All resource constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Non-negativity constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Units are consistent"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Problem makes practical sense"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:c.map((a,m)=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:a.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:a.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"LP Formulation"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:a.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>d(!s),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300",children:s?"Hide Detailed Solution":"Show Detailed Solution"})}),s&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"💡 Think About..."}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:"How would the solution change if the profit per unit of one product increased? What if a new resource constraint was added?"})]})]},`example-${m}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Problem 1: Toy Factory"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"A toy factory produces cars and dolls. Each car requires 2 hours of assembly and 1 hour of painting. Each doll requires 1 hour of assembly and 2 hours of painting. The factory has 100 assembly hours and 80 painting hours available. Profit: Car ₹200, Doll ₹150."}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"Formulate the LP problem to maximize profit."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:"Check Solution"}),e.jsx("button",{className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:"Show Hint"})]}),e.jsxs("div",{className:"mt-3 text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("span",{className:"font-semibold",children:"Think about..."})," Which resources are limited? How much of each resource does each product use?"]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Problem 2: Juice Production"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"A juice company produces orange and apple juice. Orange requires 2 kg of fruit and 1 hour of processing. Apple requires 1 kg of fruit and 3 hours of processing. Available: 120 kg fruit and 150 hours. Profit: Orange ₹40/bottle, Apple ₹50/bottle."}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"Formulate the LP problem."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:"Check Solution"}),e.jsx("button",{className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:"Show Hint"})]}),e.jsxs("div",{className:"mt-3 text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("span",{className:"font-semibold",children:"Think about..."})," What are the decision variables? What is the objective?"]})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:"Problem 3: Furniture Workshop"}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"A workshop produces chairs and stools. Chair: 3 hours carpentry, 1 hour finishing. Stool: 1 hour carpentry, 2 hours finishing. Available: 180 carpentry hours, 120 finishing hours. Profit: Chair ₹600, Stool ₹400."}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:"Formulate the LP problem."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:"Check Solution"}),e.jsx("button",{className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:"Show Hint"})]}),e.jsxs("div",{className:"mt-3 text-sm text-gray-600 dark:text-gray-400",children:[e.jsx("span",{className:"font-semibold",children:"Think about..."})," How do you express the resource constraints mathematically?"]})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"💡 Tips for Solving Product-Mix Problems"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify all products:"})," What are you producing?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"List all resources:"})," What limits your production?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Define variables clearly:"})," What does each variable represent?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Formulate carefully:"})," Double-check coefficients and constraints"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Include non-negativity:"})," Production quantities cannot be negative"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(b,{title:"Product-Mix Problems FAQs",questions:v})}),e.jsx("div",{className:"mt-8",children:e.jsx(y,{content:j,title:"Product-Mix Problems",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic0_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(f,{note:"Product-mix problems are the foundation of LP formulation. I always start with these because students can easily relate to manufacturing and production scenarios. The key is helping students identify the decision variables, objective, and constraints in a structured way. Once they master product-mix problems, they can apply the same logic to more complex LP problems. Encourage students to practice translating word problems into mathematical formulations - this is a skill that improves with practice."})})]})})},F=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),k=[{question:"What is a resource allocation problem in LP?",shortAnswer:"A resource allocation problem involves distributing limited resources among competing activities to achieve the best outcome.",explanation:"Unlike product-mix problems that focus on production quantities, resource allocation problems focus on how to best use available resources like money, time, personnel, or materials across different activities or departments.",hint:"Think about distributing limited resources optimally.",level:"basic",codeExample:`Maximize Z = 8x + 6y
Subject to: x + y ≤ 500, x ≥ 200, y ≥ 100`},{question:"How is a resource allocation problem different from a product-mix problem?",shortAnswer:"Product-mix focuses on production quantities; resource allocation focuses on distributing resources across activities.",explanation:"In product-mix, you decide how many of each product to make. In resource allocation, you decide how to distribute limited resources (budget, time, personnel) among competing uses.",hint:"Products vs. resources.",level:"intermediate",codeExample:`Product-mix: how many chairs and tables
Resource allocation: how to allocate budget to departments`},{question:"What are the key components of a resource allocation LP problem?",shortAnswer:"Decision variables (allocations), objective function, resource constraints, and allocation requirements.",explanation:"Decision variables represent amounts allocated to each activity. The objective is typically maximization or minimization. Resource constraints limit total allocations. Requirements may include minimum or maximum allocations.",hint:"Variables, objective, constraints, requirements.",level:"basic",codeExample:"Variables: x, y; Objective: Max Z; Constraints: resource limits; Requirements: min/max allocations"},{question:"How do you formulate the objective function in a resource allocation problem?",shortAnswer:"Sum the value or benefit from each activity multiplied by the amount allocated to that activity.",explanation:"Each unit of allocation to an activity produces a certain return. The objective sums these returns across all activities.",hint:"Sum of benefits from all activities.",level:"basic",codeExample:"Maximize Z = 8x + 6y (where x and y are allocations)"},{question:"What are resource constraints in resource allocation problems?",shortAnswer:"Resource constraints limit how much of each resource can be allocated across activities.",explanation:"Each resource has a limited amount available. The total allocation across activities cannot exceed this limit.",hint:"Limited resources bound allocation.",level:"basic",codeExample:"Budget: x + y ≤ 500, Time: 4x + 6y ≤ 240"},{question:"Why are minimum allocation requirements important?",shortAnswer:"Minimum requirements ensure critical activities receive adequate resources.",explanation:"Some activities may need a minimum allocation to remain operational, meet contracts, or maintain service levels. These requirements are constraints in the LP formulation.",hint:"Ensuring critical activities get resources.",level:"intermediate",codeExample:"x ≥ 200 (minimum budget for department X)"},{question:"What is the difference between resource allocation and resource scheduling?",shortAnswer:"Resource allocation decides how much to allocate; scheduling decides when to use allocated resources.",explanation:"Allocation determines quantities assigned to different activities. Scheduling determines the timing of resource usage within those allocations.",hint:"How much vs. when.",level:"intermediate",codeExample:`Allocation: 100 hours to project A
Scheduling: when those 100 hours are used`},{question:"How do you handle multiple resources in an allocation problem?",shortAnswer:"Each resource becomes a separate constraint in the LP formulation.",explanation:"For each type of resource (budget, time, personnel, etc.), create a constraint that sums usage across all activities and limits it to the available amount.",hint:"One constraint per resource type.",level:"intermediate",codeExample:"Budget: x + y ≤ 500, Time: 4x + 6y ≤ 240, Personnel: 2x + 3y ≤ 100"},{question:"What is the role of capacity constraints in resource allocation?",shortAnswer:"Capacity constraints limit how much of a resource can be allocated to a specific activity.",explanation:"While resource constraints limit total usage across all activities, capacity constraints limit usage by individual activities or departments.",hint:"Limits per activity.",level:"intermediate",codeExample:"x ≤ 100 (department X capacity), y ≤ 120 (department Y capacity)"},{question:"What is a shadow price in resource allocation problems?",shortAnswer:"Shadow price indicates how much the objective would improve with one more unit of a resource.",explanation:"For binding resource constraints, the shadow price tells you the marginal value of additional resources. This helps in investment and resource acquisition decisions.",hint:"Value of additional resources.",level:"advanced",codeExample:"Shadow price = ₹2 per hour means each extra hour adds ₹2 to value"},{question:"How do you interpret slack in a resource allocation problem?",shortAnswer:"Slack is the amount of a resource that remains unused at the optimal allocation.",explanation:"Positive slack indicates the resource is not a constraint and could be reduced or redirected without affecting the optimum.",hint:"Unused resource capacity.",level:"intermediate",codeExample:"If 500 available and 480 used, slack = 20 units"},{question:"What is a binding constraint in resource allocation?",shortAnswer:"A binding constraint is a resource that is fully utilized at the optimal allocation.",explanation:"When slack = 0 for a resource, it's binding. This resource limits the optimal solution and has a positive shadow price.",hint:"Fully utilized resource.",level:"intermediate",codeExample:"If budget: x + y = 500 at optimal, budget is binding"},{question:"How do you handle allocation problems with multiple objectives?",shortAnswer:"Multiple objectives can be handled through goal programming, weighted objectives, or trade-off analysis.",explanation:"Real-world problems often have multiple objectives. Goal programming minimizes deviations from targets. Weighted objectives combine multiple goals into one objective.",hint:"Balancing multiple goals.",level:"advanced",codeExample:"Maximize profit and minimize environmental impact"},{question:"What are common applications of resource allocation in business?",shortAnswer:"Budget allocation, staff scheduling, investment portfolio, and project management.",explanation:"Businesses constantly allocate resources: money across departments, staff to projects, investment across assets, and time across activities.",hint:"Business resource decisions.",level:"basic",codeExample:`Budget allocation: how to spend ₹100,000
Staff scheduling: who works when`},{question:"How do you handle uncertainty in resource allocation problems?",shortAnswer:"Use sensitivity analysis, scenario analysis, or stochastic programming.",explanation:"Resource availability and returns may be uncertain. Sensitivity analysis examines how changes affect the solution. Scenario analysis explores different possible futures.",hint:"Planning for uncertainty.",level:"advanced",codeExample:"Best-case, worst-case, and most-likely scenarios"},{question:"What is the difference between maximizing and minimizing in resource allocation?",shortAnswer:"Maximization seeks the best outcome (profit, value); minimization seeks the least cost or resource use.",explanation:"Resource allocation problems can aim to maximize returns, benefits, or value, or minimize costs, time, or resource usage.",hint:"Best vs. least.",level:"basic",codeExample:"Maximize profit, minimize cost"},{question:"How do you formulate a resource allocation problem with fixed costs?",shortAnswer:"Fixed costs require binary variables or additional constraints to model.",explanation:"If an activity has a fixed cost regardless of allocation level, it needs to be modeled using binary variables (0/1) to decide whether to undertake the activity.",hint:"Fixed costs need special handling.",level:"advanced",codeExample:"Fixed cost: if x > 0 then cost = 1000, else cost = 0"},{question:"What is the role of human judgment in resource allocation?",shortAnswer:"LP provides optimal recommendations; human judgment considers qualitative factors not in the model.",explanation:"LP models may not capture all qualitative factors like morale, stakeholder preferences, or organizational culture. Human judgment is essential for final decisions.",hint:"Math + Judgment.",level:"intermediate",codeExample:"LP suggests allocation; management considers employee satisfaction"},{question:"How do you allocate resources among multiple projects?",shortAnswer:"Use a resource allocation model with projects as activities and resources as constraints.",explanation:"Each project consumes resources and produces returns. The model allocates resources across projects to maximize total return while respecting resource limits.",hint:"Projects compete for resources.",level:"intermediate",codeExample:"Projects A, B, C competing for budget and personnel"},{question:"What is the difference between resource allocation and resource leveling?",shortAnswer:"Resource allocation decides how much; resource leveling smooths resource usage over time.",explanation:"Allocation determines quantities assigned to activities. Leveling adjusts the timing of activities to avoid peaks and valleys in resource usage.",hint:"How much vs. when.",level:"advanced",codeExample:`Allocation: 100 hours to project
Leveling: spread those 100 hours evenly`},{question:"How do you handle priority constraints in resource allocation?",shortAnswer:"Add priority constraints that ensure high-priority activities get resources first.",explanation:"Some activities have higher priority than others. Priority constraints ensure these activities receive sufficient resources before others.",hint:"High priority gets resources first.",level:"advanced",codeExample:"x ≥ y (Activity X has priority over Activity Y)"},{question:"What is the economic interpretation of resource allocation LP?",shortAnswer:"It represents the optimal distribution of scarce resources to maximize value.",explanation:"Resources are scarce and have opportunity costs. LP finds the allocation that creates the most value from limited resources.",hint:"Scarce resources, maximum value.",level:"intermediate",codeExample:"Allocate budget where it creates most value"},{question:"How do you allocate resources across multiple time periods?",shortAnswer:"Use a multi-period LP model with time-indexed variables and constraints.",explanation:"Resources may be allocated across different time periods. Each period has its own resource availability and constraints.",hint:"Allocation over time.",level:"advanced",codeExample:"Budget allocation across months: x₁ + x₂ + ... ≤ total"},{question:"What is the role of divisibility in resource allocation?",shortAnswer:"Divisibility determines whether resources can be split into fractional units.",explanation:"Some resources (money, time) are divisible; others (people, equipment) are indivisible and require integer programming.",hint:"Can resources be split?",level:"intermediate",codeExample:"Money is divisible; people are indivisible"}],N=`TOPIC 1: RESOURCE ALLOCATION PROBLEMS\r
=====================================\r
\r
INTRODUCTION\r
------------\r
Resource allocation problems involve distributing limited resources among \r
competing activities to achieve the best overall outcome. This is a \r
fundamental application of linear programming in business and government.\r
\r
WHAT IS RESOURCE ALLOCATION?\r
---------------------------\r
Resource allocation is the process of assigning available resources to \r
various activities or departments to maximize benefits or minimize costs.\r
\r
KEY COMPONENTS\r
--------------\r
1. Resources to Allocate:\r
   - Money (budgets, funds)\r
   - Time (staff hours, machine hours)\r
   - Personnel (employees, staff)\r
   - Materials (supplies, equipment)\r
\r
2. Activities/Departments:\r
   - Competing for resources\r
   - Each has different resource needs\r
   - Each produces different returns\r
\r
3. Constraints:\r
   - Resource availability\r
   - Minimum allocation requirements\r
   - Maximum allocation limits\r
\r
GENERAL FORM\r
------------\r
Maximize (or Minimize) Z = c₁x₁ + c₂x₂ + ... + cₙxₙ\r
\r
Subject to:\r
a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)\r
a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)\r
...\r
x₁ ≥ min₁, x₂ ≥ min₂, ... (Minimum requirements)\r
x₁ ≤ max₁, x₂ ≤ max₂, ... (Maximum limits)\r
x₁, x₂, ..., xₙ ≥ 0\r
\r
EXAMPLE\r
-------\r
Problem: Allocate ₹500,000 between Production (x) and Marketing (y).\r
Production yields 8 units profit per ₹1,000; Marketing yields 6 units.\r
Minimum: Production ₹200,000, Marketing ₹100,000.\r
\r
Solution:\r
Let x = Production allocation (₹000), y = Marketing allocation (₹000)\r
Maximize Z = 8x + 6y\r
Subject to:\r
x + y ≤ 500 (Budget)\r
x ≥ 200 (Production minimum)\r
y ≥ 100 (Marketing minimum)\r
x, y ≥ 0\r
\r
KEY DIFFERENCES FROM PRODUCT-MIX\r
--------------------------------\r
Product-Mix Problems:\r
- Variables = product quantities\r
- Goal = max profit\r
- Constraints = resources\r
\r
Resource Allocation Problems:\r
- Variables = resource allocations\r
- Goal = max value/efficiency\r
- Constraints = resource limits + allocation requirements\r
\r
TYPES OF CONSTRAINTS\r
--------------------\r
1. Resource Constraints:\r
   - Limited availability\r
   - Sum of allocations ≤ available\r
\r
2. Minimum Requirements:\r
   - Critical activities need minimum allocation\r
   - x ≥ min_x\r
\r
3. Maximum Limits:\r
   - Capacity or policy limits\r
   - x ≤ max_x\r
\r
BEST PRACTICES\r
--------------\r
1. Identify all resources clearly\r
2. Include all relevant requirements\r
3. Check for conflicting constraints\r
4. Perform sensitivity analysis\r
5. Consider qualitative factors\r
\r
COMMON MISTAKES\r
---------------\r
1. Forgetting minimum allocation requirements\r
2. Ignoring capacity constraints\r
3. Overlooking non-negativity\r
4. Using inconsistent units\r
\r
TEACHER'S NOTE\r
--------------\r
Resource allocation problems help students understand how to make \r
optimal decisions under scarcity. These problems are valuable in \r
developing analytical thinking and decision-making skills."`,S=()=>{const[i,l]=r.useState("concept"),[s,d]=r.useState({}),[n,c]=r.useState(null),[a,m]=r.useState(null),u=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Budget Allocation",problem:"A company has ₹500,000 to allocate between two departments: Production (x) and Marketing (y). Production generates 8 units of profit per ₹1,000, while Marketing generates 6 units per ₹1,000. At least ₹200,000 must go to Production and at least ₹100,000 to Marketing.",solution:`Let x = amount allocated to Production (₹000), y = amount allocated to Marketing (₹000)
Maximize Z = 8x + 6y
Subject to:
x + y ≤ 500 (Budget)
x ≥ 200 (Production minimum)
y ≥ 100 (Marketing minimum)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = Production allocation (₹000), y = Marketing allocation (₹000)

Step 2: Formulate objective function
Production generates 8 units per ₹1,000: 8x
Marketing generates 6 units per ₹1,000: 6y
Maximize Z = 8x + 6y

Step 3: Formulate constraints
Budget: x + y ≤ 500
Production minimum: x ≥ 200
Marketing minimum: y ≥ 100
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (200,100), (400,100), (200,300)
Z(200,100) = 8(200) + 6(100) = 1600 + 600 = 2200
Z(400,100) = 8(400) + 6(100) = 3200 + 600 = 3800
Z(200,300) = 8(200) + 6(300) = 1600 + 1800 = 3400

Step 5: Optimal solution
Maximum value = 3800 at (400,100)
Allocate ₹400,000 to Production and ₹100,000 to Marketing.`},{id:2,title:"Example 2: Staff Assignment",problem:"A consulting firm has 240 hours available to assign between two clients. Client A requires 4 hours per unit and generates ₹5,000 profit. Client B requires 6 hours per unit and generates ₹7,000 profit. At least 20 units of Client A and 15 units of Client B must be served.",solution:`Let x = units of Client A, y = units of Client B
Maximize Z = 5000x + 7000y
Subject to:
4x + 6y ≤ 240 (Total hours)
x ≥ 20 (Client A minimum)
y ≥ 15 (Client B minimum)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = units of Client A, y = units of Client B

Step 2: Formulate objective function
Profit from Client A = 5000x, Profit from Client B = 7000y
Maximize Z = 5000x + 7000y

Step 3: Formulate constraints
Total hours: 4x + 6y ≤ 240
Client A minimum: x ≥ 20
Client B minimum: y ≥ 15
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (20,15), (37.5,15), (20,26.67)
Z(20,15) = 5000(20) + 7000(15) = 100000 + 105000 = 205000
Z(37.5,15) = 5000(37.5) + 7000(15) = 187500 + 105000 = 292500
Z(20,26.67) = 5000(20) + 7000(26.67) = 100000 + 186690 = 286690

Step 5: Optimal solution
Maximum profit = ₹292,500 at (37.5, 15)
Serve 37.5 units of Client A and 15 units of Client B.`},{id:3,title:"Example 3: Advertising Budget",problem:"A company has ₹100,000 for advertising on TV and Radio. TV ads cost ₹5,000 each and reach 10,000 people. Radio ads cost ₹2,000 each and reach 5,000 people. At least 5 TV ads and 10 Radio ads must be placed.",solution:`Let x = number of TV ads, y = number of Radio ads
Maximize Z = 10x + 5y (Reach in 000)
Subject to:
5x + 2y ≤ 100 (Budget)
x ≥ 5 (TV minimum)
y ≥ 10 (Radio minimum)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = number of TV ads, y = number of Radio ads

Step 2: Formulate objective function
TV reach = 10,000 per ad = 10x
Radio reach = 5,000 per ad = 5y
Maximize Z = 10x + 5y (Reach in 000)

Step 3: Formulate constraints
Budget: 5x + 2y ≤ 100 (₹000)
TV minimum: x ≥ 5
Radio minimum: y ≥ 10
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (5,10), (16,10), (5,37.5)
Z(5,10) = 10(5) + 5(10) = 50 + 50 = 100
Z(16,10) = 10(16) + 5(10) = 160 + 50 = 210
Z(5,37.5) = 10(5) + 5(37.5) = 50 + 187.5 = 237.5

Step 5: Optimal solution
Maximum reach = 237,500 people at (5, 37.5)
Place 5 TV ads and 37.5 Radio ads (round to 38).`},{id:4,title:"Example 4: Resource Distribution",problem:"A school district has ₹200,000 to allocate between two schools. School A requires ₹8,000 per student and has capacity for 100 students. School B requires ₹6,000 per student and has capacity for 120 students. At least 60 students must be served at each school.",solution:`Let x = students at School A, y = students at School B
Maximize Z = x + y (Total students)
Subject to:
8x + 6y ≤ 200 (Budget)
x ≤ 100 (School A capacity)
y ≤ 120 (School B capacity)
x ≥ 60 (School A minimum)
y ≥ 60 (School B minimum)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = students at School A, y = students at School B

Step 2: Formulate objective function
Maximize total students: Z = x + y

Step 3: Formulate constraints
Budget: 8x + 6y ≤ 200 (₹000)
School A capacity: x ≤ 100
School B capacity: y ≤ 120
School A minimum: x ≥ 60
School B minimum: y ≥ 60
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (60,60), (100,60), (60,120)
Z(60,60) = 60 + 60 = 120
Z(100,60) = 100 + 60 = 160
Z(60,120) = 60 + 120 = 180

Step 5: Optimal solution
Maximum students = 180 at (60,120)
Serve 60 students at School A and 120 students at School B.

Check budget: 8(60) + 6(120) = 480 + 720 = 1200 (₹120,000) within budget.`}],h=[{id:1,title:"Budget Allocation",problem:"A company has ₹800,000 to allocate between Research (x) and Development (y). Research yields 10 units of value per ₹1,000, Development yields 8 units per ₹1,000. At least ₹300,000 must go to Research and at least ₹200,000 to Development.",hint:"Let x = Research allocation (₹000), y = Development allocation (₹000). What is the objective? What are the constraints?",solution:`Let x = Research (₹000), y = Development (₹000)
Maximize Z = 10x + 8y
Subject to:
x + y ≤ 800 (Budget)
x ≥ 300 (Research minimum)
y ≥ 200 (Development minimum)
x, y ≥ 0`},{id:2,title:"Staff Scheduling",problem:"A call center has 300 hours of staff time available. Two types of calls need handling: Sales calls (x) require 2 minutes each and generate ₹50 profit. Support calls (y) require 3 minutes each and generate ₹40 profit. At least 2,000 Sales calls and 1,500 Support calls must be handled.",hint:"Convert minutes to hours. Let x = Sales calls, y = Support calls. What is the time constraint?",solution:`Let x = Sales calls, y = Support calls
Maximize Z = 50x + 40y
Subject to:
(2/60)x + (3/60)y ≤ 300 (Hours)
x ≥ 2000 (Sales minimum)
y ≥ 1500 (Support minimum)
x, y ≥ 0`},{id:3,title:"Equipment Allocation",problem:"A construction company has 200 machine-hours available. Two types of jobs need equipment: Excavation (x) requires 4 hours and generates ₹8,000 profit. Lifting (y) requires 2 hours and generates ₹5,000 profit. At least 20 Excavation jobs and 30 Lifting jobs must be completed.",hint:"Let x = Excavation jobs, y = Lifting jobs. What is the machine-hour constraint?",solution:`Let x = Excavation jobs, y = Lifting jobs
Maximize Z = 8000x + 5000y
Subject to:
4x + 2y ≤ 200 (Machine hours)
x ≥ 20 (Excavation minimum)
y ≥ 30 (Lifting minimum)
x, y ≥ 0`}],p=t=>{d(o=>({...o,[t]:!o[t]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Resource Allocation Problems"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to formulate and solve resource allocation problems using linear programming to optimally distribute limited resources among competing activities."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:u.map(t=>e.jsx("button",{onClick:()=>l(t.id),className:g("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-green-600 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Resource Allocation Problem?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A resource allocation problem involves distributing limited resources (money, time, personnel, materials) among competing activities or departments to achieve the best overall outcome. Unlike product-mix problems that focus on production quantities, resource allocation problems focus on how to best use available resources."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Limited resources to distribute"}),e.jsx("li",{children:"Multiple activities/departments"}),e.jsx("li",{children:"Different resource consumption rates"}),e.jsx("li",{children:"Different returns from each activity"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Real-World Applications"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Budget allocation across departments"}),e.jsx("li",{children:"Staff scheduling and assignment"}),e.jsx("li",{children:"Investment portfolio management"}),e.jsx("li",{children:"Public resource distribution"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps to Formulate a Resource Allocation Problem"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify resources to allocate"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🎯"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Define allocation variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Formulate resource constraints"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Add minimum/maximum requirements"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"General Form of Resource Allocation Problem"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 font-mono text-sm",children:e.jsxs("div",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("p",{className:"font-bold text-blue-600 dark:text-blue-400",children:"Objective:"}),e.jsx("p",{className:"ml-4",children:"Maximize (or Minimize) Z = c₁x₁ + c₂x₂ + ... + cₙxₙ"}),e.jsx("p",{className:"font-bold text-green-600 dark:text-green-400 mt-2",children:"Resource Constraints:"}),e.jsx("p",{className:"ml-4",children:"a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)"}),e.jsx("p",{className:"ml-4",children:"a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)"}),e.jsx("p",{className:"ml-4",children:"..."}),e.jsx("p",{className:"font-bold text-purple-600 dark:text-purple-400 mt-2",children:"Additional Requirements:"}),e.jsx("p",{className:"ml-4",children:"x₁ ≥ min₁, x₂ ≥ min₂, ... (Minimum allocations)"}),e.jsx("p",{className:"ml-4",children:"x₁ ≤ max₁, x₂ ≤ max₂, ... (Maximum allocations)"}),e.jsx("p",{className:"ml-4 font-bold",children:"x₁, x₂, ..., xₙ ≥ 0"})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Resource Allocation Problems"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Identify all resources that constrain allocation"}),e.jsx("li",{children:"Include minimum and maximum allocation requirements"}),e.jsx("li",{children:"Consider both quantitative and qualitative factors"}),e.jsx("li",{children:"Use sensitivity analysis for robust decisions"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Forgetting minimum allocation requirements"}),e.jsx("li",{children:"Ignoring capacity constraints"}),e.jsx("li",{children:"Confusing resource consumption rates"}),e.jsx("li",{children:"Overlooking non-negativity"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All resources identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Allocation variables defined"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Resource constraints formulated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Minimum/maximum requirements included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Non-negativity constraints added"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Units are consistent"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"LP Formulation"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>p(t.id),className:"px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-300",children:s[t.id]?"Hide Detailed Solution":"Show Detailed Solution"})}),s[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:h.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsxs("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:["Problem ",t.id,": ",t.title]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:"Formulate the LP problem to maximize value."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>c(n===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:n===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>m(a===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:a===t.id?"Hide Hint":"Show Hint"})]}),a===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),n===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"💡 Tips for Solving Resource Allocation Problems"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify all resources:"})," What limits the allocation?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Consider requirements:"})," Are there minimum or maximum allocations?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Define variables clearly:"})," What does each variable represent?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Include non-negativity:"})," Allocations cannot be negative"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Use correct units:"})," Ensure consistency across all constraints"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(b,{title:"Resource Allocation Problems FAQs",questions:k})}),e.jsx("div",{className:"mt-8",children:e.jsx(y,{content:N,title:"Resource Allocation Problems",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic1_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(f,{note:"Resource allocation problems are a natural progression from product-mix problems. While product-mix focuses on production quantities, resource allocation focuses on distributing limited resources. Both are essential LP skills. I've found that students often find resource allocation problems more intuitive because they can relate to budget allocation, time management, and resource distribution in their own lives. Encourage students to think about how they allocate their own time and money - this makes the concepts more relatable."})})]})})},W=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),A=[{question:"What is the objective of a profit maximization problem?",shortAnswer:"To maximize total profit by determining the optimal quantities of products to produce.",explanation:"Profit maximization problems aim to find the production quantities that generate the highest possible profit, subject to resource constraints.",hint:"Maximize profit, not revenue.",level:"basic",codeExample:"Maximize Z = 40x + 50y (Profit from chairs and tables)"},{question:"How is profit different from revenue?",shortAnswer:"Profit is revenue minus costs; revenue is the total income from sales.",explanation:"Revenue = Price × Quantity. Profit = Revenue - Total Costs. Profit maximization considers both income and expenses.",hint:"Profit = Revenue - Cost.",level:"basic",codeExample:"Revenue = 100x + 80y, Profit = (100-60)x + (80-50)y"},{question:"What are the key components of a profit maximization LP problem?",shortAnswer:"Decision variables (product quantities), profit coefficients, resource constraints, and non-negativity constraints.",explanation:"Variables represent quantities of each product. Profit coefficients are profit per unit. Resource constraints limit production. Non-negativity ensures quantities are positive.",hint:"Variables, profit per unit, constraints.",level:"basic",codeExample:"Maximize Z = p₁x + p₂y, subject to resource constraints, x, y ≥ 0"},{question:"How do you calculate profit per unit?",shortAnswer:"Profit per unit = Selling price per unit - Variable cost per unit.",explanation:"Fixed costs are not included in per-unit profit calculations because they don't change with production quantity. They affect total profit but not the optimal mix.",hint:"Price - Variable Cost = Profit per unit.",level:"intermediate",codeExample:"Price = ₹100, Variable Cost = ₹60 → Profit = ₹40 per unit"},{question:"What is the difference between profit maximization and cost minimization?",shortAnswer:"Profit maximization seeks the highest profit with ≤ constraints; cost minimization seeks the lowest cost with ≥ constraints.",explanation:"Profit maximization is typically used for production planning. Cost minimization is used for diet planning, blending, and purchasing problems.",hint:"Max profit vs. min cost.",level:"intermediate",codeExample:"Max Z = 40x + 50y vs. Min Z = 20x + 30y"},{question:"Why are resource constraints important in profit maximization?",shortAnswer:"Resources limit how much you can produce, so they determine the maximum possible profit.",explanation:"Without resource constraints, you could produce unlimited quantities. Real-world problems always have limited resources like labor, materials, and capital.",hint:"Limited resources limit profit.",level:"basic",codeExample:"Labor: 2x + 3y ≤ 120, Materials: 3x + 2y ≤ 90"},{question:"What happens if a product has negative profit?",shortAnswer:"The optimal solution would produce zero units of that product (unless there's a minimum requirement).",explanation:"If a product loses money (negative profit), you wouldn't produce it unless required by contract or for other business reasons.",hint:"Don't produce losing products.",level:"intermediate",codeExample:"If profit = -₹10 per unit, produce x = 0"},{question:"How do fixed costs affect profit maximization?",shortAnswer:"Fixed costs don't affect the optimal product mix but do affect the total profit amount.",explanation:"Fixed costs are constant regardless of production quantity. They shift the profit line but don't change the optimal quantities.",hint:"Fixed costs don't change the optimal mix.",level:"intermediate",codeExample:"Z = (Price - Variable Cost)x + (Price - Variable Cost)y - Fixed Costs"},{question:"What is the role of contribution margin in profit maximization?",shortAnswer:"Contribution margin (price - variable cost) determines the profit per unit and is used in the objective function.",explanation:"Contribution margin shows how much each unit contributes to covering fixed costs and generating profit. Products with higher contribution margins are typically preferred.",hint:"Contribution margin = profit per unit.",level:"intermediate",codeExample:"Contribution margin = ₹40 for product A, ₹50 for product B"},{question:"Can profit maximization problems have multiple optimal solutions?",shortAnswer:"Yes, when the objective function is parallel to a binding constraint, multiple product mixes give the same profit.",explanation:"This happens when the profit ratio equals the resource usage ratio for two products.",hint:"Same profit from different mixes.",level:"advanced",codeExample:"Both (50,0) and (0,40) give the same profit"},{question:"What is the economic interpretation of shadow prices in profit maximization?",shortAnswer:"Shadow prices represent the maximum amount you should pay for additional resources.",explanation:"If a resource has a shadow price of ₹2.50, each additional unit of that resource adds ₹2.50 to profit. You should pay up to ₹2.50 for more of that resource.",hint:"Value of additional resources.",level:"advanced",codeExample:"Shadow price = ₹2.50/hour → Pay up to ₹2.50 for extra hours"},{question:"How do you handle minimum production requirements in profit maximization?",shortAnswer:"Add constraints like x ≥ min_x to ensure minimum quantities are produced.",explanation:"Some products may have minimum production requirements due to contracts, market presence, or strategic reasons.",hint:"Minimum requirements as constraints.",level:"intermediate",codeExample:"x ≥ 20 (minimum chairs to produce)"},{question:"What is the difference between maximizing profit and maximizing contribution margin?",shortAnswer:"Maximizing profit considers all costs; maximizing contribution margin focuses on variable costs only.",explanation:"If fixed costs are constant, maximizing contribution margin is equivalent to maximizing profit. This simplifies the problem.",hint:"Contribution margin = Revenue - Variable Cost.",level:"advanced",codeExample:"Maximize total contribution margin = Σ(Price - Variable Cost) × Quantity"},{question:"How do you formulate a profit maximization problem with multiple products?",shortAnswer:"Extend the two-product formulation: Max Z = p₁x₁ + p₂x₂ + ... + pₙxₙ.",explanation:"Each product has its own profit per unit and resource requirements. Add variables and terms for each product.",hint:"Add variables and profit terms.",level:"advanced",codeExample:"Max Z = 40x + 50y + 30z (three products)"},{question:"What is the relationship between profit maximization and resource allocation?",shortAnswer:"Profit maximization allocates resources to products that generate the highest profit per unit of resource.",explanation:"The LP model optimally allocates limited resources across products to maximize total profit.",hint:"Resources go to most profitable products.",level:"intermediate",codeExample:"Allocate labor hours to products with highest profit per hour"},{question:"How do you identify the bottleneck in a profit maximization problem?",shortAnswer:"The bottleneck is the resource with zero slack at the optimal solution.",explanation:"Binding constraints indicate resources that are fully utilized. These are the bottlenecks that limit profit.",hint:"Fully utilized resource = bottleneck.",level:"intermediate",codeExample:"Labor: 2x + 3y = 120 (binding) → Labor is the bottleneck"},{question:"What is the practical significance of profit maximization LP?",shortAnswer:"It helps businesses make optimal production decisions to maximize profitability.",explanation:"Profit maximization LP guides managers on what to produce and in what quantities to achieve the highest profit.",hint:"Guide production decisions.",level:"basic",codeExample:"What products to produce and how many."},{question:"How does demand affect profit maximization?",shortAnswer:"Demand constraints limit production to market demand, adding upper bounds.",explanation:"You can't sell more than the market demands. Add constraints like x ≤ demand_x to reflect this.",hint:"Can't exceed market demand.",level:"intermediate",codeExample:"x ≤ 100, y ≤ 80 (demand constraints)"},{question:"What is the difference between maximizing profit and maximizing revenue?",shortAnswer:"Revenue maximization ignores costs; profit maximization considers both revenue and costs.",explanation:"Revenue maximization might recommend producing low-profit products. Profit maximization focuses on what's actually profitable.",hint:"Profit = Revenue - Cost.",level:"intermediate",codeExample:`Revenue: Max R = 100x + 80y
Profit: Max Z = 40x + 30y`}],P=`TOPIC 2: PROFIT MAXIMIZATION PROBLEMS\r
=====================================\r
\r
INTRODUCTION\r
------------\r
Profit maximization is the most common application of linear programming \r
in business. The goal is to find the optimal product mix that generates \r
maximum profit subject to resource constraints.\r
\r
WHAT IS PROFIT MAXIMIZATION?\r
---------------------------\r
Profit maximization determines the quantities of products to produce to \r
achieve the highest possible profit, given limited resources.\r
\r
KEY FORMULA\r
-----------\r
Profit = Revenue - Total Costs\r
Total Profit = Σ(Price per unit - Variable Cost per unit) × Quantity - Fixed Costs\r
\r
Since fixed costs are constant, maximizing profit is equivalent to \r
maximizing total contribution margin:\r
Maximize Z = Σ(Price - Variable Cost) × Quantity\r
\r
GENERAL FORM\r
------------\r
Maximize Z = p₁x₁ + p₂x₂ + ... + pₙxₙ\r
\r
Subject to:\r
a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)\r
a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)\r
...\r
x₁, x₂, ..., xₙ ≥ 0\r
\r
Where pᵢ = profit per unit of product i\r
\r
KEY DIFFERENCES FROM COST MINIMIZATION\r
--------------------------------------\r
Profit Maximization:\r
- Objective: Max Z\r
- pᵢ = profit per unit\r
- Uses ≤ constraints\r
- Focus: maximize profit\r
\r
Cost Minimization:\r
- Objective: Min Z\r
- cᵢ = cost per unit\r
- Uses ≥ constraints\r
- Focus: minimize cost\r
\r
STEPS TO SOLVE\r
--------------\r
1. Identify products and variables\r
2. Calculate profit per unit\r
3. Identify resource constraints\r
4. Formulate the LP problem\r
5. Solve graphically\r
6. Interpret results\r
\r
EXAMPLE\r
-------\r
Problem: A factory produces chairs (x) and tables (y).\r
Chair: ₹40 profit, 2 labor hours, 3 wood units\r
Table: ₹50 profit, 3 labor hours, 2 wood units\r
Available: 120 labor hours, 90 wood units\r
\r
Formulation:\r
Maximize Z = 40x + 50y\r
Subject to:\r
2x + 3y ≤ 120 (Labor)\r
3x + 2y ≤ 90 (Wood)\r
x, y ≥ 0\r
\r
Solution:\r
Corner points: (0,0), (30,0), (18,24), (0,40)\r
Optimal: (0,40) with Z = ₹2,000\r
Produce 0 chairs and 40 tables.\r
\r
INTERPRETATION\r
--------------\r
- Optimal production mix: 0 chairs, 40 tables\r
- Maximum profit: ₹2,000\r
- Labor: fully utilized\r
- Wood: 10 units slack\r
\r
KEY TERMS\r
---------\r
• Contribution Margin: Price - Variable Cost\r
• Bottleneck: Resource with zero slack\r
• Shadow Price: Value of additional resources\r
• Fixed Costs: Constant regardless of production\r
\r
COMMON MISTAKES\r
---------------\r
1. Confusing revenue with profit\r
2. Forgetting variable costs\r
3. Ignoring fixed costs in profit calculation\r
4. Missing minimum production constraints\r
5. Not including all resource constraints\r
\r
BEST PRACTICES\r
--------------\r
1. Calculate contribution margin correctly\r
2. Include all relevant costs\r
3. Consider minimum production requirements\r
4. Identify all resource constraints\r
5. Verify and interpret the solution\r
\r
TEACHER'S NOTE\r
--------------\r
Profit maximization is the most intuitive LP application. Students \r
understand the goal of making more profit. The key is helping them \r
distinguish between revenue and profit, and understand that profit \r
requires considering both income and costs. Encourage students to \r
think about real businesses and how they might use LP to make better \r
decisions."`,M=()=>{const[i,l]=r.useState("concept"),[s,d]=r.useState({}),[n,c]=r.useState(null),[a,m]=r.useState(null),u=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Furniture Manufacturing",problem:"A furniture company produces chairs and tables. Each chair requires 2 hours of labor and 3 units of wood. Each table requires 3 hours of labor and 2 units of wood. The company has 120 labor hours and 90 wood units available daily. Profit per chair is ₹40 and per table is ₹50. How many chairs and tables should be produced to maximize profit?",solution:`Let x = number of chairs, y = number of tables
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120 (Labor)
3x + 2y ≤ 90 (Wood)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = number of chairs, y = number of tables

Step 2: Formulate objective function
Profit from chairs = 40x, Profit from tables = 50y
Maximize Z = 40x + 50y

Step 3: Formulate constraints
Labor: 2x + 3y ≤ 120
Wood: 3x + 2y ≤ 90
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (0,0), (30,0), (18,24), (0,40)
Z(0,0) = 0
Z(30,0) = 40(30) + 50(0) = 1200
Z(18,24) = 40(18) + 50(24) = 720 + 1200 = 1920
Z(0,40) = 40(0) + 50(40) = 2000

Step 5: Optimal solution
Maximum profit = ₹2000 at (0,40)
Produce 0 chairs and 40 tables.

Resource utilization:
Labor: 2(0) + 3(40) = 120 hours (fully utilized)
Wood: 3(0) + 2(40) = 80 units (10 units slack)`},{id:2,title:"Example 2: Bakery Profit Maximization",problem:"A bakery produces cakes and pastries. Each cake requires 2 kg flour and 3 hours labor. Each pastry requires 1 kg flour and 2 hours labor. The bakery has 200 kg flour and 150 hours labor available. Profit per cake is ₹600 and per pastry is ₹400. What is the optimal production mix?",solution:`Let x = number of cakes, y = number of pastries
Maximize Z = 600x + 400y
Subject to:
2x + y ≤ 200 (Flour)
3x + 2y ≤ 150 (Labor)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = number of cakes, y = number of pastries

Step 2: Formulate objective function
Profit from cakes = 600x, Profit from pastries = 400y
Maximize Z = 600x + 400y

Step 3: Formulate constraints
Flour: 2x + y ≤ 200
Labor: 3x + 2y ≤ 150
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (0,0), (50,0), (25,75), (0,100)
Z(0,0) = 0
Z(50,0) = 600(50) + 400(0) = 30000
Z(25,75) = 600(25) + 400(75) = 15000 + 30000 = 45000
Z(0,100) = 600(0) + 400(100) = 40000

Step 5: Optimal solution
Maximum profit = ₹45,000 at (25,75)
Produce 25 cakes and 75 pastries.

Resource utilization:
Flour: 2(25) + 75 = 125 kg (75 kg slack)
Labor: 3(25) + 2(75) = 75 + 150 = 150 hours (fully utilized)`},{id:3,title:"Example 3: Electronics Profit Maximization",problem:"An electronics company produces Standard and Premium devices. Standard requires 2 hours assembly and 1 hour testing. Premium requires 3 hours assembly and 2 hours testing. Available: 180 assembly hours and 100 testing hours daily. Profit: Standard ₹500, Premium ₹800. Find the profit-maximizing production plan.",solution:`Let x = Standard units, y = Premium units
Maximize Z = 500x + 800y
Subject to:
2x + 3y ≤ 180 (Assembly)
x + 2y ≤ 100 (Testing)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = number of Standard units, y = number of Premium units

Step 2: Formulate objective function
Profit from Standard = 500x, Profit from Premium = 800y
Maximize Z = 500x + 800y

Step 3: Formulate constraints
Assembly: 2x + 3y ≤ 180
Testing: x + 2y ≤ 100
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (0,0), (90,0), (60,20), (0,50)
Z(0,0) = 0
Z(90,0) = 500(90) + 800(0) = 45000
Z(60,20) = 500(60) + 800(20) = 30000 + 16000 = 46000
Z(0,50) = 500(0) + 800(50) = 40000

Step 5: Optimal solution
Maximum profit = ₹46,000 at (60,20)
Produce 60 Standard units and 20 Premium units.

Resource utilization:
Assembly: 2(60) + 3(20) = 120 + 60 = 180 hours (fully utilized)
Testing: 60 + 2(20) = 60 + 40 = 100 hours (fully utilized)`},{id:4,title:"Example 4: Agricultural Profit Maximization",problem:"A farmer grows wheat and corn. Wheat requires 2 acres and 3 hours of labor per unit. Corn requires 3 acres and 2 hours of labor per unit. Available: 100 acres and 120 labor hours. Profit: Wheat ₹8,000/unit, Corn ₹10,000/unit. What crop mix maximizes profit?",solution:`Let x = units of wheat, y = units of corn
Maximize Z = 8000x + 10000y
Subject to:
2x + 3y ≤ 100 (Land)
3x + 2y ≤ 120 (Labor)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = units of wheat, y = units of corn

Step 2: Formulate objective function
Profit from wheat = 8000x, Profit from corn = 10000y
Maximize Z = 8000x + 10000y

Step 3: Formulate constraints
Land: 2x + 3y ≤ 100
Labor: 3x + 2y ≤ 120
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (0,0), (50,0), (28,16), (0,40)
Z(0,0) = 0
Z(50,0) = 8000(50) + 10000(0) = 400000
Z(28,16) = 8000(28) + 10000(16) = 224000 + 160000 = 384000
Z(0,40) = 8000(0) + 10000(40) = 400000

Step 5: Optimal solution
Maximum profit = ₹400,000 at (50,0) OR (0,40)
Multiple optimal solutions exist!

Interpretation:
Both wheat-only (50 units) and corn-only (40 units) give the same profit.
The farmer can choose based on other factors (market demand, risk, etc.)`}],h=[{id:1,title:"Garment Factory",problem:"A garment factory produces shirts and pants. Each shirt requires 2 hours of cutting and 1 hour of sewing. Each pant requires 1 hour of cutting and 2 hours of sewing. Available: 80 cutting hours and 100 sewing hours. Profit: Shirt ₹300, Pant ₹400. Find the optimal production mix.",hint:"Let x = shirts, y = pants. What are the cutting and sewing constraints?",solution:`Let x = shirts, y = pants
Maximize Z = 300x + 400y
Subject to:
2x + y ≤ 80 (Cutting)
x + 2y ≤ 100 (Sewing)
x, y ≥ 0`},{id:2,title:"Pharmaceutical Production",problem:"A pharmaceutical company produces two drugs. Drug A requires 3 hours of mixing and 2 hours of packaging. Drug B requires 2 hours of mixing and 4 hours of packaging. Available: 120 mixing hours and 160 packaging hours. Profit: Drug A ₹500, Drug B ₹700. Maximize profit.",hint:"Let x = Drug A units, y = Drug B units. What are the mixing and packaging constraints?",solution:`Let x = Drug A, y = Drug B
Maximize Z = 500x + 700y
Subject to:
3x + 2y ≤ 120 (Mixing)
2x + 4y ≤ 160 (Packaging)
x, y ≥ 0`},{id:3,title:"Furniture Workshop",problem:"A workshop produces desks and cabinets. Desk: 4 hours carpentry, 2 hours finishing. Cabinet: 2 hours carpentry, 4 hours finishing. Available: 160 carpentry hours, 120 finishing hours. Profit: Desk ₹1,000, Cabinet ₹1,200. Maximize profit.",hint:"Let x = desks, y = cabinets. What are the carpentry and finishing constraints?",solution:`Let x = desks, y = cabinets
Maximize Z = 1000x + 1200y
Subject to:
4x + 2y ≤ 160 (Carpentry)
2x + 4y ≤ 120 (Finishing)
x, y ≥ 0`}],p=t=>{d(o=>({...o,[t]:!o[t]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Profit Maximization Problems"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to formulate and solve profit maximization problems using linear programming to find the optimal product mix that generates maximum profit."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:u.map(t=>e.jsx("button",{onClick:()=>l(t.id),className:g("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Profit Maximization Problem?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A profit maximization problem is a type of linear programming problem where the objective is to maximize total profit by determining the optimal quantities of products to produce, subject to resource constraints. This is the most common type of LP problem in business."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Maximize total profit"}),e.jsx("li",{children:"Each product has a profit per unit"}),e.jsx("li",{children:"Resources limit production"}),e.jsx("li",{children:"Goal: Best use of limited resources"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Real-World Applications"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Manufacturing production planning"}),e.jsx("li",{children:"Product portfolio optimization"}),e.jsx("li",{children:"Resource allocation for maximum return"}),e.jsx("li",{children:"Pricing and product mix decisions"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps to Formulate a Profit Maximization Problem"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify products and variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💰"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Determine profit per unit"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify resource constraints"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Solve and interpret results"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"General Form of Profit Maximization Problem"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 font-mono text-sm",children:e.jsxs("div",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("p",{className:"font-bold text-blue-600 dark:text-blue-400",children:"Objective:"}),e.jsx("p",{className:"ml-4",children:"Maximize Z = p₁x₁ + p₂x₂ + ... + pₙxₙ"}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 ml-4",children:"Where pᵢ = profit per unit of product i"}),e.jsx("p",{className:"font-bold text-green-600 dark:text-green-400 mt-2",children:"Subject to:"}),e.jsx("p",{className:"ml-4",children:"a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≤ b₁ (Resource 1)"}),e.jsx("p",{className:"ml-4",children:"a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≤ b₂ (Resource 2)"}),e.jsx("p",{className:"ml-4",children:"..."}),e.jsx("p",{className:"ml-4",children:"x₁, x₂, ..., xₙ ≥ 0"})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Key Differences from Cost Minimization"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 border-l-4 border-indigo-500",children:[e.jsx("h4",{className:"font-semibold text-indigo-700 dark:text-indigo-400 mb-2",children:"Profit Maximization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Max Z = p₁x₁ + p₂x₂"}),e.jsx("li",{children:"pᵢ = profit per unit"}),e.jsx("li",{children:"Typically uses ≤ constraints"}),e.jsx("li",{children:"Focus on revenue minus costs"}),e.jsx("li",{children:"Used for production planning"})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Cost Minimization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Min Z = c₁x₁ + c₂x₂"}),e.jsx("li",{children:"cᵢ = cost per unit"}),e.jsx("li",{children:"Typically uses ≥ constraints"}),e.jsx("li",{children:"Focus on minimizing expenses"}),e.jsx("li",{children:"Used for diet, blending problems"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Profit Maximization Problems"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Calculate profit per unit carefully"}),e.jsx("li",{children:"Consider fixed vs variable costs"}),e.jsx("li",{children:"Check for minimum production requirements"}),e.jsx("li",{children:"Include all relevant costs in profit calculation"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Confusing revenue with profit"}),e.jsx("li",{children:"Forgetting variable costs"}),e.jsx("li",{children:"Ignoring fixed costs in profit calculation"}),e.jsx("li",{children:"Missing minimum production constraints"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Profit per unit correctly calculated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All resources constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Objective function correctly formulated"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Non-negativity constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Minimum production requirements checked"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Solution verified and interpreted"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"LP Formulation"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>p(t.id),className:"px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-300",children:s[t.id]?"Hide Detailed Solution":"Show Detailed Solution"})}),s[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:h.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsxs("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:["Problem ",t.id,": ",t.title]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:"Formulate the LP problem to maximize profit."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>c(n===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:n===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>m(a===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:a===t.id?"Hide Hint":"Show Hint"})]}),a===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),n===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6 border border-indigo-200 dark:border-indigo-800",children:[e.jsx("h4",{className:"font-semibold text-indigo-700 dark:text-indigo-400 mb-2",children:"💡 Tips for Solving Profit Maximization Problems"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Calculate profit correctly:"})," Profit = Revenue - Variable Costs"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify all products:"})," What are you producing?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"List all resources:"})," What limits production?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check for minimum requirements:"})," Some products may have minimum production"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Include non-negativity:"})," Production quantities cannot be negative"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(b,{title:"Profit Maximization Problems FAQs",questions:A})}),e.jsx("div",{className:"mt-8",children:e.jsx(y,{content:P,title:"Profit Maximization Problems",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic2_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(f,{note:"Profit maximization is the most common and intuitive application of LP. Students naturally understand the goal of making more profit. I emphasize the distinction between revenue and profit - students often confuse the two. The key insight is that profit maximization requires understanding both revenue (price × quantity) and costs (variable costs × quantity + fixed costs). I encourage students to think about real businesses they know and how they might use LP to make better decisions."})})]})})},O=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})),q=[{question:"What is the objective of a cost minimization problem?",shortAnswer:"To minimize total cost while meeting all requirements.",explanation:"Cost minimization problems find the cheapest way to meet requirements such as nutritional needs, production targets, or quality standards.",hint:"Minimize cost, meet requirements.",level:"basic",codeExample:"Minimize Z = 20x + 30y (Cost of food items)"},{question:"What type of constraints are typically used in cost minimization?",shortAnswer:"Greater than or equal to (≥) constraints for requirements.",explanation:"Cost minimization problems typically require meeting minimum standards or demands, so constraints are of the form: requirement ≥ minimum.",hint:"≥ constraints for requirements.",level:"basic",codeExample:"4x + 3y ≥ 24 (Protein requirement)"},{question:"How is cost minimization different from profit maximization?",shortAnswer:"Cost minimization minimizes costs with ≥ constraints; profit maximization maximizes profit with ≤ constraints.",explanation:"Cost minimization focuses on meeting requirements at lowest cost. Profit maximization focuses on maximizing profit with limited resources.",hint:"Min cost vs. max profit.",level:"intermediate",codeExample:"Min Z = 20x + 30y vs. Max Z = 40x + 50y"},{question:"What are common applications of cost minimization?",shortAnswer:"Diet planning, blending, production planning, transportation, and purchasing.",explanation:"Any problem where you need to meet requirements at minimum cost can be formulated as a cost minimization problem.",hint:"Diet, blending, production, transportation.",level:"basic",codeExample:"Minimize cost of food meeting nutritional needs"},{question:"Why do cost minimization problems use ≥ constraints?",shortAnswer:"Because requirements must be at least a minimum amount - you need to meet or exceed the requirement.",explanation:"If you need at least 24 units of protein, the constraint is 4x + 3y ≥ 24. Going over the requirement is allowed but may be unnecessary.",hint:"Must meet or exceed requirements.",level:"intermediate",codeExample:"Protein: 4x + 3y ≥ 24"},{question:"What is surplus in a cost minimization problem?",shortAnswer:"Surplus is the amount by which a requirement is exceeded at the optimal solution.",explanation:"Surplus = LHS - RHS for ≥ constraints. If a requirement is exceeded, there is surplus. This may indicate inefficiency.",hint:"Excess above requirement.",level:"intermediate",codeExample:"Protein: LHS = 26, RHS = 24 → Surplus = 2 units"},{question:"How do you handle availability constraints in cost minimization?",shortAnswer:"Add ≤ constraints to limit how much of each option can be used.",explanation:"If materials have limited availability, add constraints like x ≤ max_x to reflect these limits.",hint:"Limited availability as ≤ constraints.",level:"intermediate",codeExample:"x ≤ 100 (Material X availability)"},{question:"What is the difference between cost and price?",shortAnswer:"Cost is what you pay; price is what you charge. Cost minimization focuses on what you pay.",explanation:"In cost minimization, the objective is to minimize your expenses. Price (what you sell for) is not part of cost minimization problems.",hint:"Cost = what you pay.",level:"basic",codeExample:"Minimize cost = 20x + 30y (what you pay)"},{question:"Why might a cost minimization problem have multiple optimal solutions?",shortAnswer:"When different combinations of options give the same minimum cost.",explanation:"If the cost ratio equals the requirement ratio for two options, multiple solutions may give the same minimum cost.",hint:"Same cost from different mixes.",level:"advanced",codeExample:"Both (6,0) and (0,4) give the same minimum cost"},{question:"What is the role of shadow prices in cost minimization?",shortAnswer:"Shadow prices indicate the cost increase if a requirement is tightened by one unit.",explanation:"For binding ≥ constraints, the shadow price tells you how much cost would increase if the requirement increased by one unit.",hint:"Cost increase per unit of requirement.",level:"advanced",codeExample:"Shadow price = ₹5 means cost increases by ₹5 per unit of requirement"},{question:"How do fixed costs affect cost minimization?",shortAnswer:"Fixed costs don't affect the optimal solution but increase total cost.",explanation:"Fixed costs are constant regardless of the quantity chosen. They shift total cost but don't change the optimal mix.",hint:"Fixed costs don't change optimal mix.",level:"intermediate",codeExample:"Total Cost = Variable Cost + Fixed Cost"},{question:"What is the difference between cost minimization and cost reduction?",shortAnswer:"Cost minimization finds the optimal solution; cost reduction is a continuous improvement process.",explanation:"Cost minimization is a one-time optimization. Cost reduction is ongoing efforts to reduce costs over time.",hint:"Find optimum vs. continuous improvement.",level:"advanced",codeExample:"Minimize current costs vs. reduce costs over time"},{question:"How do you formulate a blending problem as cost minimization?",shortAnswer:"Minimize cost of materials while meeting quality requirements.",explanation:"Blending problems involve mixing materials to meet specifications at minimum cost. Requirements include quality attributes and quantity.",hint:"Mix materials to meet specs at min cost.",level:"intermediate",codeExample:"Min Z = 50x + 40y, subject to quality constraints"},{question:"What is the difference between cost minimization and cost effectiveness?",shortAnswer:"Cost minimization finds lowest cost; cost effectiveness considers value relative to cost.",explanation:"Cost minimization is purely financial. Cost effectiveness considers the value or benefit obtained for the cost.",hint:"Lowest cost vs. best value.",level:"advanced",codeExample:"Min cost vs. max value per rupee"},{question:"Why is it important to check for surplus in cost minimization?",shortAnswer:"Surplus indicates over-meeting requirements, which may be unnecessary and costly.",explanation:"If there's surplus, you might be able to reduce cost by adjusting the mix. However, sometimes surplus is unavoidable or even desirable.",hint:"Surplus may mean unnecessary cost.",level:"intermediate",codeExample:"Protein surplus = 2 units → Could reduce protein source"},{question:"What is the role of quality constraints in cost minimization?",shortAnswer:"Quality constraints ensure the solution meets quality standards.",explanation:"In blending or production problems, quality constraints (like minimum percentage of ingredients) must be satisfied.",hint:"Quality standards as constraints.",level:"intermediate",codeExample:"Ingredient A ≥ 60% of total blend"},{question:"How do you handle demand constraints in cost minimization?",shortAnswer:"Add constraints to ensure production meets demand.",explanation:"If there's a minimum demand to meet, add a constraint like production ≥ demand.",hint:"Meet demand at minimum cost.",level:"intermediate",codeExample:"x + y ≥ 200 (Total production demand)"},{question:"What is the practical significance of cost minimization in business?",shortAnswer:"It helps businesses reduce expenses while maintaining quality and meeting requirements.",explanation:"Cost minimization helps companies improve profitability by reducing input costs without sacrificing quality or output.",hint:"Reduce costs, maintain quality.",level:"basic",codeExample:"Find cheapest way to produce required output"},{question:"How do you identify surplus nutrients in a diet problem?",shortAnswer:"Calculate LHS - RHS for each nutrient constraint at the optimal solution.",explanation:"If LHS > RHS, there's surplus. This means you're getting more of that nutrient than required.",hint:"LHS - RHS = surplus.",level:"intermediate",codeExample:"Protein: 4(6) + 3(0) = 24, RHS = 24 → No surplus"},{question:"What is the difference between cost minimization and expense reduction?",shortAnswer:"Cost minimization optimizes the mix; expense reduction focuses on reducing specific costs.",explanation:"Cost minimization finds the optimal combination of inputs. Expense reduction focuses on lowering individual cost items.",hint:"Optimize mix vs. reduce items.",level:"advanced",codeExample:"Find cheapest mix vs. negotiate lower prices"}],E=`TOPIC 3: COST MINIMIZATION PROBLEMS\r
===================================\r
\r
INTRODUCTION\r
------------\r
Cost minimization problems are a fundamental application of linear \r
programming where the objective is to meet requirements at the lowest \r
possible cost. These problems are common in diet planning, blending, \r
manufacturing, and logistics.\r
\r
WHAT IS COST MINIMIZATION?\r
-------------------------\r
Cost minimization finds the optimal way to meet requirements while \r
minimizing total cost. Unlike profit maximization, which focuses on \r
resource constraints (≤), cost minimization focuses on requirement \r
constraints (≥).\r
\r
KEY CHARACTERISTICS\r
-------------------\r
1. Objective: Minimize total cost\r
2. Variables: Quantities of options/inputs\r
3. Requirements: ≥ constraints (minimum standards)\r
4. Availability: ≤ constraints (limits)\r
5. Non-negativity: x ≥ 0, y ≥ 0\r
\r
GENERAL FORM\r
------------\r
Minimize Z = c₁x₁ + c₂x₂ + ... + cₙxₙ\r
\r
Subject to (Requirements):\r
a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≥ b₁ (Requirement 1)\r
a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≥ b₂ (Requirement 2)\r
...\r
\r
Subject to (Availability):\r
x₁ ≤ max₁, x₂ ≤ max₂, ...\r
x₁, x₂, ..., xₙ ≥ 0\r
\r
COMMON APPLICATIONS\r
-------------------\r
1. Diet Planning:\r
   - Meet nutritional requirements\r
   - Minimize food cost\r
   - Example: Protein and carb requirements\r
\r
2. Blending Problems:\r
   - Mix materials to meet specifications\r
   - Minimize material cost\r
   - Example: Chemical mixtures\r
\r
3. Production Planning:\r
   - Meet production targets\r
   - Minimize production cost\r
   - Example: Machine allocation\r
\r
4. Transportation:\r
   - Meet shipping requirements\r
   - Minimize shipping cost\r
   - Example: Warehouse distribution\r
\r
KEY DIFFERENCES FROM PROFIT MAXIMIZATION\r
----------------------------------------\r
Cost Minimization:\r
- Min Z = c₁x₁ + c₂x₂\r
- Uses ≥ constraints\r
- Focus: Meet requirements at min cost\r
\r
Profit Maximization:\r
- Max Z = p₁x₁ + p₂x₂\r
- Uses ≤ constraints\r
- Focus: Maximize profit with resources\r
\r
EXAMPLE: DIET PLANNING\r
----------------------\r
Problem: Meet protein and carbohydrate requirements at minimum cost.\r
\r
Food A: ₹20/serving, 4 protein, 3 carbs\r
Food B: ₹30/serving, 3 protein, 5 carbs\r
Requirements: 24 protein, 18 carbs\r
\r
Formulation:\r
Minimize Z = 20x + 30y\r
Subject to:\r
4x + 3y ≥ 24 (Protein)\r
3x + 5y ≥ 18 (Carbs)\r
x, y ≥ 0\r
\r
Solution:\r
Corner points: (0,8), (6,2), (6,0)\r
Optimal: (6,0) with Z = ₹120\r
\r
INTERPRETATION\r
--------------\r
- Use 6 servings of Food A\r
- Use 0 servings of Food B\r
- Minimum cost: ₹120\r
- Protein: exactly met (24 units)\r
- Carbs: exactly met (18 units)\r
\r
KEY TERMS\r
---------\r
• Surplus: Amount by which requirement is exceeded\r
• Binding Constraint: Requirement exactly met (surplus = 0)\r
• Shadow Price: Cost increase if requirement increases\r
• Feasible Region: All solutions meeting requirements\r
\r
COMMON MISTAKES\r
---------------\r
1. Using ≤ instead of ≥ for requirements\r
2. Forgetting availability constraints\r
3. Ignoring surplus\r
4. Misinterpreting the feasible region\r
\r
BEST PRACTICES\r
--------------\r
1. Identify all requirements carefully\r
2. Check for availability limits\r
3. Calculate surplus at optimal\r
4. Verify all constraints are satisfied\r
5. Interpret results in context\r
\r
TEACHER'S NOTE\r
--------------\r
Cost minimization problems help students understand the concept of \r
"meeting requirements at minimum cost." The key insight is that \r
requirements are typically minimums (≥), not maximums (≤). I \r
encourage students to think about their own decisions - buying \r
groceries, planning meals, or choosing transportation - as \r
cost minimization problems."`,z=()=>{const[i,l]=r.useState("concept"),[s,d]=r.useState({}),[n,c]=r.useState(null),[a,m]=r.useState(null),u=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Diet Planning",problem:"A dietitian needs to plan a meal that provides at least 24 units of protein and 18 units of carbohydrates. Food A costs ₹20 per serving and provides 4 units of protein and 3 units of carbohydrates. Food B costs ₹30 per serving and provides 3 units of protein and 5 units of carbohydrates. What is the minimum cost diet?",solution:`Let x = servings of Food A, y = servings of Food B
Minimize Z = 20x + 30y
Subject to:
4x + 3y ≥ 24 (Protein)
3x + 5y ≥ 18 (Carbs)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = servings of Food A, y = servings of Food B

Step 2: Formulate objective function
Cost of Food A = 20x, Cost of Food B = 30y
Minimize Z = 20x + 30y

Step 3: Formulate constraints
Protein: 4x + 3y ≥ 24
Carbohydrates: 3x + 5y ≥ 18
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (0,8), (6,2), (6,0)
Z(0,8) = 20(0) + 30(8) = 240
Z(6,2) = 20(6) + 30(2) = 120 + 60 = 180
Z(6,0) = 20(6) + 30(0) = 120

Step 5: Optimal solution
Minimum cost = ₹120 at (6,0)
Use 6 servings of Food A and 0 servings of Food B.

Nutrient check:
Protein: 4(6) + 3(0) = 24 (exactly met)
Carbs: 3(6) + 5(0) = 18 (exactly met)`},{id:2,title:"Example 2: Blending Problem",problem:"A company produces a product by blending two materials. Material X costs ₹50 per kg and contains 80% of ingredient A. Material Y costs ₹40 per kg and contains 50% of ingredient A. The product must contain at least 60 kg of ingredient A. Available: 100 kg of Material X and 80 kg of Material Y. What is the minimum cost blend?",solution:`Let x = kg of Material X, y = kg of Material Y
Minimize Z = 50x + 40y
Subject to:
0.8x + 0.5y ≥ 60 (Ingredient A)
x ≤ 100 (Material X availability)
y ≤ 80 (Material Y availability)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = kg of Material X, y = kg of Material Y

Step 2: Formulate objective function
Cost of Material X = 50x, Cost of Material Y = 40y
Minimize Z = 50x + 40y

Step 3: Formulate constraints
Ingredient A: 0.8x + 0.5y ≥ 60
Material X availability: x ≤ 100
Material Y availability: y ≤ 80
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (75,0), (25,80), (100,0)
Z(75,0) = 50(75) + 40(0) = 3,750
Z(25,80) = 50(25) + 40(80) = 1,250 + 3,200 = 4,450
Z(100,0) = 50(100) + 40(0) = 5,000

Step 5: Optimal solution
Minimum cost = ₹3,750 at (75,0)
Use 75 kg of Material X and 0 kg of Material Y.

Check: 0.8(75) = 60 kg of ingredient A (exactly met)`},{id:3,title:"Example 3: Production Planning",problem:"A factory must produce at least 100 units of product. Two machines are available. Machine A costs ₹200 per hour and produces 10 units per hour. Machine B costs ₹150 per hour and produces 8 units per hour. Machine A can run for at most 12 hours, Machine B for at most 10 hours. Find the minimum cost production plan.",solution:`Let x = hours on Machine A, y = hours on Machine B
Minimize Z = 200x + 150y
Subject to:
10x + 8y ≥ 100 (Production)
x ≤ 12 (Machine A max)
y ≤ 10 (Machine B max)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = hours on Machine A, y = hours on Machine B

Step 2: Formulate objective function
Cost of Machine A = 200x, Cost of Machine B = 150y
Minimize Z = 200x + 150y

Step 3: Formulate constraints
Production: 10x + 8y ≥ 100
Machine A max: x ≤ 12
Machine B max: y ≤ 10
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (10,0), (12,0), (12,5), (10,0)
Z(10,0) = 200(10) + 150(0) = 2,000
Z(12,0) = 200(12) + 150(0) = 2,400
Z(12,5) = 200(12) + 150(5) = 2,400 + 750 = 3,150

Step 5: Optimal solution
Minimum cost = ₹2,000 at (10,0)
Use Machine A for 10 hours only.

Check: 10(10) = 100 units (exactly met)`},{id:4,title:"Example 4: Transportation Cost",problem:"A company needs to ship 200 units of goods from two warehouses. Warehouse 1 has 120 units available and costs ₹5 per unit to ship. Warehouse 2 has 100 units available and costs ₹7 per unit to ship. Find the minimum cost shipping plan.",solution:`Let x = units from Warehouse 1, y = units from Warehouse 2
Minimize Z = 5x + 7y
Subject to:
x + y = 200 (Total demand)
x ≤ 120 (Warehouse 1 supply)
y ≤ 100 (Warehouse 2 supply)
x, y ≥ 0`,detailedSolution:`Step 1: Define variables
x = units from Warehouse 1, y = units from Warehouse 2

Step 2: Formulate objective function
Cost from Warehouse 1 = 5x, Cost from Warehouse 2 = 7y
Minimize Z = 5x + 7y

Step 3: Formulate constraints
Total demand: x + y = 200
Warehouse 1 supply: x ≤ 120
Warehouse 2 supply: y ≤ 100
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Solve graphically
Corner points: (100,100), (120,80)
Z(100,100) = 5(100) + 7(100) = 500 + 700 = 1,200
Z(120,80) = 5(120) + 7(80) = 600 + 560 = 1,160

Step 5: Optimal solution
Minimum cost = ₹1,160 at (120,80)
Ship 120 units from Warehouse 1 and 80 units from Warehouse 2.`}],h=[{id:1,title:"Nutrition Planning",problem:"A nutritionist needs to meet minimum requirements of 20 units of Vitamin A and 15 units of Vitamin B. Food P costs ₹25 per unit and provides 5 units of Vitamin A and 2 units of Vitamin B. Food Q costs ₹35 per unit and provides 3 units of Vitamin A and 5 units of Vitamin B. Find the minimum cost diet.",hint:"Let x = Food P units, y = Food Q units. What are the vitamin constraints?",solution:`Let x = Food P, y = Food Q
Minimize Z = 25x + 35y
Subject to:
5x + 3y ≥ 20 (Vitamin A)
2x + 5y ≥ 15 (Vitamin B)
x, y ≥ 0`},{id:2,title:"Minimum Cost Production",problem:"A factory must produce at least 150 units. Machine A costs ₹300 per hour and produces 15 units per hour. Machine B costs ₹250 per hour and produces 10 units per hour. Machine A max 8 hours, Machine B max 10 hours. Find minimum cost.",hint:"Let x = hours on Machine A, y = hours on Machine B. What are the production and machine constraints?",solution:`Let x = Machine A hours, y = Machine B hours
Minimize Z = 300x + 250y
Subject to:
15x + 10y ≥ 150
x ≤ 8
y ≤ 10
x, y ≥ 0`},{id:3,title:"Blending Optimization",problem:"A chemical company needs to produce 100 kg of a mixture containing at least 40 kg of ingredient X. Material A costs ₹60/kg and contains 60% of ingredient X. Material B costs ₹50/kg and contains 40% of ingredient X. Available: 80 kg of Material A, 70 kg of Material B. Find minimum cost.",hint:"Let x = kg of Material A, y = kg of Material B. What are the ingredient and availability constraints?",solution:`Let x = Material A, y = Material B
Minimize Z = 60x + 50y
Subject to:
0.6x + 0.4y ≥ 40
x + y ≥ 100
x ≤ 80
y ≤ 70
x, y ≥ 0`}],p=t=>{d(o=>({...o,[t]:!o[t]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Cost Minimization Problems"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to formulate and solve cost minimization problems using linear programming to find the optimal solution that meets requirements at the lowest cost."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:u.map(t=>e.jsx("button",{onClick:()=>l(t.id),className:g("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-rose-600 text-white shadow-lg shadow-rose-200 dark:shadow-rose-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is a Cost Minimization Problem?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"A cost minimization problem is a type of linear programming problem where the objective is to minimize total cost while meeting certain requirements or demands. These problems are common in diet planning, blending, purchasing, and production planning where costs must be minimized."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Characteristics"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Minimize total cost"}),e.jsx("li",{children:"Each option has a cost per unit"}),e.jsx("li",{children:"Requirements must be met (≥ constraints)"}),e.jsx("li",{children:"Goal: Meet requirements at lowest cost"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Real-World Applications"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Diet and nutrition planning"}),e.jsx("li",{children:"Raw material blending"}),e.jsx("li",{children:"Transportation and logistics"}),e.jsx("li",{children:"Production planning with cost constraints"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps to Formulate a Cost Minimization Problem"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📝"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify options and variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"💰"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Determine cost per unit"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify requirements (≥ constraints)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Solve and interpret results"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"General Form of Cost Minimization Problem"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 font-mono text-sm",children:e.jsxs("div",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("p",{className:"font-bold text-blue-600 dark:text-blue-400",children:"Objective:"}),e.jsx("p",{className:"ml-4",children:"Minimize Z = c₁x₁ + c₂x₂ + ... + cₙxₙ"}),e.jsx("p",{className:"text-xs text-gray-500 dark:text-gray-400 ml-4",children:"Where cᵢ = cost per unit of option i"}),e.jsx("p",{className:"font-bold text-green-600 dark:text-green-400 mt-2",children:"Subject to (Requirements):"}),e.jsx("p",{className:"ml-4",children:"a₁₁x₁ + a₁₂x₂ + ... + a₁ₙxₙ ≥ b₁ (Requirement 1)"}),e.jsx("p",{className:"ml-4",children:"a₂₁x₁ + a₂₂x₂ + ... + a₂ₙxₙ ≥ b₂ (Requirement 2)"}),e.jsx("p",{className:"ml-4",children:"..."}),e.jsx("p",{className:"font-bold text-purple-600 dark:text-purple-400 mt-2",children:"Availability Constraints:"}),e.jsx("p",{className:"ml-4",children:"x₁ ≤ max₁, x₂ ≤ max₂, ... (Maximum limits)"}),e.jsx("p",{className:"ml-4",children:"x₁, x₂, ..., xₙ ≥ 0"})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Key Differences from Profit Maximization"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-rose-50 dark:bg-rose-900/20 rounded-lg p-4 border-l-4 border-rose-500",children:[e.jsx("h4",{className:"font-semibold text-rose-700 dark:text-rose-400 mb-2",children:"Cost Minimization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Min Z = c₁x₁ + c₂x₂"}),e.jsx("li",{children:"cᵢ = cost per unit"}),e.jsx("li",{children:"Uses ≥ constraints (requirements)"}),e.jsx("li",{children:"Focus: Minimize expenses"}),e.jsx("li",{children:"Used for diet, blending problems"})]})]}),e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 border-l-4 border-indigo-500",children:[e.jsx("h4",{className:"font-semibold text-indigo-700 dark:text-indigo-400 mb-2",children:"Profit Maximization"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Objective: Max Z = p₁x₁ + p₂x₂"}),e.jsx("li",{children:"pᵢ = profit per unit"}),e.jsx("li",{children:"Uses ≤ constraints (resources)"}),e.jsx("li",{children:"Focus: Maximize profit"}),e.jsx("li",{children:"Used for production planning"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Cost Minimization Problems"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Identify all requirements carefully"}),e.jsx("li",{children:"Check for minimum and maximum availability"}),e.jsx("li",{children:"Consider quality constraints"}),e.jsx("li",{children:"Look for surplus nutrients or resources"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Using ≤ instead of ≥ for requirements"}),e.jsx("li",{children:"Forgetting availability constraints"}),e.jsx("li",{children:"Ignoring surplus in requirements"}),e.jsx("li",{children:"Misinterpreting the feasible region"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Mini Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Cost per unit correctly identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All requirements included (≥ constraints)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Availability constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Non-negativity constraints included"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Surplus resources identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Solution verified and interpreted"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"LP Formulation"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>p(t.id),className:"px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-all duration-300",children:s[t.id]?"Hide Detailed Solution":"Show Detailed Solution"})}),s[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Detailed Solution"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems"}),e.jsx("div",{className:"space-y-6",children:h.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsxs("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:["Problem ",t.id,": ",t.title]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:"Formulate the LP problem to minimize cost."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>c(n===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:n===t.id?"Hide Solution":"Check Solution"}),e.jsx("button",{onClick:()=>m(a===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:a===t.id?"Hide Hint":"Show Hint"})]}),a===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),n===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-rose-50 dark:bg-rose-900/20 rounded-lg p-6 border border-rose-200 dark:border-rose-800",children:[e.jsx("h4",{className:"font-semibold text-rose-700 dark:text-rose-400 mb-2",children:"💡 Tips for Solving Cost Minimization Problems"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify requirements:"})," What must be met? (≥ constraints)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Consider availability:"})," What limits your options? (≤ constraints)"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Define variables clearly:"})," What does each variable represent?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Include non-negativity:"})," Quantities cannot be negative"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check for surplus:"})," Some requirements may be exceeded"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(b,{title:"Cost Minimization Problems FAQs",questions:q})}),e.jsx("div",{className:"mt-8",children:e.jsx(y,{content:E,title:"Cost Minimization Problems",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic3_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(f,{note:"Cost minimization problems are the natural complement to profit maximization. In many real-world scenarios, the objective is to minimize costs while meeting specific requirements - from diet planning to manufacturing. I emphasize to students that the key difference is the direction of the constraints: profit maximization typically has ≤ (resource constraints), while cost minimization typically has ≥ (requirement constraints). This simple distinction helps students quickly identify which type of problem they're dealing with."})})]})})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})),T=[{question:"What is the first step in translating a verbal problem to LP?",shortAnswer:"Read the problem carefully and identify the decision variables.",explanation:"Before you can formulate anything, you need to understand what you're deciding. Variables represent the quantities you want to determine.",hint:"What are you trying to decide?",level:"basic",codeExample:"Let x = number of chairs, y = number of tables"},{question:"What does 'at most' mean in LP constraints?",shortAnswer:"It means ≤ (less than or equal to).",explanation:"'At most' indicates an upper limit. For example, 'at most 10 hours' means ≤ 10 hours.",hint:"At most = ≤",level:"basic",codeExample:"x + y ≤ 10"},{question:"What does 'at least' mean in LP constraints?",shortAnswer:"It means ≥ (greater than or equal to).",explanation:"'At least' indicates a minimum requirement. For example, 'at least 8 units' means ≥ 8 units.",hint:"At least = ≥",level:"basic",codeExample:"x + y ≥ 8"},{question:"How do you identify the objective function in a word problem?",shortAnswer:"Look for words like 'maximize', 'minimize', 'profit', 'cost', 'revenue', etc.",explanation:"The objective is what you're trying to optimize. Clue words include: maximize, minimize, profit, cost, revenue, benefit, etc.",hint:"Look for optimization words.",level:"basic",codeExample:"Maximize Z = 40x + 50y (Profit)"},{question:"What does 'available' mean in LP constraints?",shortAnswer:"It means you have a limited amount of a resource, so you use ≤.",explanation:"'Available' indicates resource constraints. The total usage cannot exceed the available amount.",hint:"Available = limited resource = ≤",level:"intermediate",codeExample:"3x + 2y ≤ 120 (Labor available)"},{question:"How do you translate percentage constraints?",shortAnswer:"Convert the percentage to a linear inequality: x ≥ p(x + y) then simplify.",explanation:"If Product A must be at least 40% of total, write x ≥ 0.4(x + y), then simplify to 0.6x ≥ 0.4y.",hint:"Convert % to decimal and simplify.",level:"advanced",codeExample:"x ≥ 0.4(x + y) → 3x ≥ 2y"},{question:"What is the role of non-negativity constraints?",shortAnswer:"They ensure variables cannot be negative, reflecting real-world constraints.",explanation:"Quantities like production, servings, or allocation cannot be negative. Always include x ≥ 0 and y ≥ 0.",hint:"Can't be negative.",level:"basic",codeExample:"x ≥ 0, y ≥ 0"},{question:"How do you identify constraints from verbal descriptions?",shortAnswer:"Look for limitations, requirements, availability, or conditions that restrict the variables.",explanation:"Constraints limit what values the variables can take. Look for words like 'limited to', 'available', 'must be', 'at most', 'at least'.",hint:"Anything that limits the variables.",level:"intermediate",codeExample:"Labor hours available: 2x + 3y ≤ 120"},{question:"What does 'exactly' mean in LP constraints?",shortAnswer:"It means equality (=).",explanation:"Sometimes a condition must be met exactly. For example, 'exactly 100 units' means = 100.",hint:"Exactly = =",level:"intermediate",codeExample:"x + y = 100"},{question:"How do you translate 'more than' in LP constraints?",shortAnswer:"It means > or ≥ (greater than).",explanation:"If you need 'more than 10 units', the constraint is x > 10 or x ≥ 11 (for integers). In LP, we typically use ≥.",hint:"More than = > or ≥",level:"intermediate",codeExample:"x ≥ 11"},{question:"How do you translate 'less than' in LP constraints?",shortAnswer:"It means < or ≤ (less than).",explanation:"If you need 'less than 10 hours', the constraint is x < 10 or x ≤ 9. In LP, we typically use ≤.",hint:"Less than = < or ≤",level:"intermediate",codeExample:"x ≤ 9"},{question:"What is the difference between 'at most' and 'less than'?",shortAnswer:"'At most' includes equality (≤); 'less than' excludes equality (<).",explanation:"'At most 10' means ≤ 10. 'Less than 10' means < 10. In LP, we use ≤ for both unless equality is explicitly excluded.",hint:"≤ vs. <",level:"intermediate",codeExample:"At most 10: x ≤ 10, Less than 10: x < 10"},{question:"How do you translate 'maximum' in LP constraints?",shortAnswer:"It indicates an upper bound, so use ≤.",explanation:"If there's a maximum limit, the constraint is 'variable ≤ maximum'.",hint:"Maximum = ≤",level:"basic",codeExample:"x ≤ 100 (Maximum production)"},{question:"How do you translate 'minimum' in LP constraints?",shortAnswer:"It indicates a lower bound, so use ≥.",explanation:"If there's a minimum requirement, the constraint is 'variable ≥ minimum'.",hint:"Minimum = ≥",level:"basic",codeExample:"x ≥ 20 (Minimum production)"},{question:"What does 'profit per unit' become in LP formulation?",shortAnswer:"It becomes the coefficient in the objective function.",explanation:"The profit per unit multiplies the variable in the objective function.",hint:"Coefficient in objective.",level:"basic",codeExample:"Profit ₹40 per unit → 40x in objective"},{question:"What does 'cost per unit' become in LP formulation?",shortAnswer:"It becomes the coefficient in the objective function for minimization.",explanation:"The cost per unit multiplies the variable in the objective function for cost minimization.",hint:"Coefficient in objective for min.",level:"basic",codeExample:"Cost ₹20 per unit → 20x in objective"},{question:"How do you translate 'total production' constraints?",shortAnswer:"Sum the variables representing production quantities.",explanation:"If total production must meet a target, add all product variables and set the constraint.",hint:"Sum of all product variables.",level:"intermediate",codeExample:"x + y ≥ 100 (Total production)"},{question:"How do you translate ratio constraints?",shortAnswer:"Write as a proportion and simplify to linear form.",explanation:"If the ratio of x to y must be at least 2:1, write x/y ≥ 2 → x ≥ 2y.",hint:"Convert ratio to linear inequality.",level:"advanced",codeExample:"x/y ≥ 2 → x ≥ 2y"},{question:"What is a common mistake when translating percentage constraints?",shortAnswer:"Forgetting that the percentage is of total, not just one variable.",explanation:"If A is at least 40% of total, write x ≥ 0.4(x + y), not just x ≥ 0.4x.",hint:"Percentage of total.",level:"advanced",codeExample:"Correct: x ≥ 0.4(x + y), Incorrect: x ≥ 0.4x"},{question:"How do you translate 'at least 50% of total' constraints?",shortAnswer:"x ≥ 0.5(x + y), then simplify to x ≥ y.",explanation:"If x must be at least 50% of total, x ≥ 0.5(x + y) → x ≥ 0.5x + 0.5y → 0.5x ≥ 0.5y → x ≥ y.",hint:"50% of total → x ≥ y.",level:"advanced",codeExample:"x ≥ 0.5(x + y) → x ≥ y"},{question:"What is the key to successful LP translation?",shortAnswer:"Practice identifying variables, objectives, and constraints systematically.",explanation:"Success comes from reading carefully, identifying clue words, and practicing regularly. The more problems you translate, the better you become.",hint:"Practice and systematic approach.",level:"basic",codeExample:"Read → Identify → Formulate → Verify"}],C=`TOPIC 4: TRANSLATING VERBAL CONDITIONS INTO MATHEMATICAL CONSTRAINTS\r
====================================================================\r
\r
INTRODUCTION\r
------------\r
Translation is the process of converting word problems into mathematical \r
LP formulations. This is the most critical skill in applying LP to \r
real-world problems.\r
\r
WHY TRANSLATION MATTERS\r
-----------------------\r
1. Bridges theory and practice\r
2. Enables solving real-world problems\r
3. Requires understanding of both language and math\r
4. Develops analytical thinking\r
\r
KEY TRANSLATION ELEMENTS\r
------------------------\r
1. Decision Variables:\r
   - What are you deciding?\r
   - Example: x = chairs, y = tables\r
\r
2. Objective Function:\r
   - What are you optimizing?\r
   - "Maximize" or "Minimize"\r
   - Example: Max Z = 40x + 50y\r
\r
3. Constraints:\r
   - What limits the solution?\r
   - Resource constraints (≤)\r
   - Requirement constraints (≥)\r
   - Equality constraints (=)\r
\r
VERBAL TO MATHEMATICAL GUIDE\r
----------------------------\r
| Verbal Phrase | Math | Example |\r
|--------------|------|---------|\r
| At most, No more than | ≤ | x + y ≤ 10 |\r
| At least, Minimum | ≥ | x + y ≥ 8 |\r
| Exactly, Equal to | = | x + y = 12 |\r
| Available, Limited | ≤ | 2x + 3y ≤ 120 |\r
| Requirement, Must have | ≥ | 4x + 2y ≥ 24 |\r
| Profit per unit | Coefficient | 40x |\r
| Cost per unit | Coefficient | 20x |\r
| Percentage | Linear form | x ≥ 0.4(x+y) |\r
\r
STEPS TO TRANSLATE\r
------------------\r
Step 1: Read Carefully\r
- Identify what you're trying to decide\r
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
- Determine coefficients (profit/cost per unit)\r
\r
Step 4: Identify Constraints\r
- Resource constraints (≤)\r
- Requirement constraints (≥)\r
- Special constraints (ratios, percentages)\r
\r
Step 5: Add Non-Negativity\r
- x ≥ 0, y ≥ 0\r
\r
Step 6: Verify\r
- Check each constraint matches the verbal condition\r
- Verify units are consistent\r
\r
COMMON MISTAKES\r
---------------\r
1. Mixing up ≤ and ≥\r
2. Forgetting non-negativity\r
3. Misidentifying the objective\r
4. Incorrectly translating percentages\r
5. Missing constraints\r
\r
PERCENTAGE CONSTRAINTS\r
----------------------\r
To translate percentage constraints:\r
1. Write the percentage condition\r
2. Convert to linear form\r
3. Simplify\r
\r
Example: A must be at least 40% of total\r
x ≥ 0.4(x + y)\r
x ≥ 0.4x + 0.4y\r
0.6x ≥ 0.4y\r
3x ≥ 2y\r
\r
RATIO CONSTRAINTS\r
-----------------\r
To translate ratio constraints:\r
1. Write the ratio condition\r
2. Convert to linear form\r
3. Simplify\r
\r
Example: x to y must be at least 2:1\r
x/y ≥ 2\r
x ≥ 2y\r
\r
BEST PRACTICES\r
--------------\r
1. Read problem multiple times\r
2. Underline key phrases\r
3. Write variables with units\r
4. Check constraint directions\r
5. Verify formulation\r
6. Practice regularly\r
\r
TEACHER'S NOTE\r
--------------\r
Translation is the most critical skill in LP. I emphasize that \r
students should practice regularly, as this skill improves with \r
experience. The key is to look for "clue words" that indicate \r
what type of constraint or objective is being described."`,L=()=>{const[i,l]=r.useState("concept"),[s,d]=r.useState({}),[n,c]=r.useState(null),[a,m]=r.useState(null),u=[{id:"concept",label:"Concept"},{id:"examples",label:"Examples"},{id:"practice",label:"Practice"}],x=[{id:1,title:"Example 1: Basic Translation",problem:"A company produces two products. Product A requires 3 hours of labor and 2 units of material. Product B requires 2 hours of labor and 4 units of material. The company has 120 labor hours and 100 material units available. Profit per unit of A is ₹50 and per unit of B is ₹60. Translate this into a mathematical LP problem.",solution:`Let x = units of Product A, y = units of Product B
Maximize Z = 50x + 60y
Subject to:
3x + 2y ≤ 120 (Labor)
2x + 4y ≤ 100 (Material)
x, y ≥ 0`,detailedSolution:`Step 1: Identify decision variables
x = number of Product A units, y = number of Product B units

Step 2: Identify the objective
Maximize profit = 50x + 60y

Step 3: Identify constraints
Labor: 3x + 2y ≤ 120
Material: 2x + 4y ≤ 100
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Check understanding
- Each unit of A uses 3 labor hours → 3x
- Each unit of B uses 2 labor hours → 2y
- Total labor ≤ 120 hours
- Each unit of A uses 2 material units → 2x
- Each unit of B uses 4 material units → 4y
- Total material ≤ 100 units`},{id:2,title:"Example 2: Minimum Requirements",problem:"A diet requires at least 24 units of protein and 18 units of carbohydrates. Food X provides 4 protein and 2 carbs per serving at ₹15 per serving. Food Y provides 3 protein and 5 carbs per serving at ₹25 per serving. What is the minimum cost diet?",solution:`Let x = servings of Food X, y = servings of Food Y
Minimize Z = 15x + 25y
Subject to:
4x + 3y ≥ 24 (Protein)
2x + 5y ≥ 18 (Carbs)
x, y ≥ 0`,detailedSolution:`Step 1: Identify decision variables
x = servings of Food X, y = servings of Food Y

Step 2: Identify the objective
Minimize cost = 15x + 25y

Step 3: Identify constraints
Protein: 4x + 3y ≥ 24 (minimum requirement)
Carbs: 2x + 5y ≥ 18 (minimum requirement)
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Key translation points
- "At least" means ≥
- "Minimum requirement" means ≥
- "Cost per serving" becomes coefficient in objective`},{id:3,title:"Example 3: Mixed Constraints",problem:"A factory produces chairs and tables. Each chair requires 2 hours of labor and 3 units of wood. Each table requires 3 hours of labor and 2 units of wood. Available: 120 labor hours and 90 wood units. Profit: Chair ₹40, Table ₹50. At least 10 chairs and 5 tables must be produced each day.",solution:`Let x = chairs, y = tables
Maximize Z = 40x + 50y
Subject to:
2x + 3y ≤ 120 (Labor)
3x + 2y ≤ 90 (Wood)
x ≥ 10 (Minimum chairs)
y ≥ 5 (Minimum tables)
x, y ≥ 0`,detailedSolution:`Step 1: Identify decision variables
x = number of chairs, y = number of tables

Step 2: Identify the objective
Maximize profit = 40x + 50y

Step 3: Identify constraints
Labor: 2x + 3y ≤ 120 (resource constraint)
Wood: 3x + 2y ≤ 90 (resource constraint)
x ≥ 10 (minimum production requirement)
y ≥ 5 (minimum production requirement)
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Key translation points
- "Available" → ≤
- "At least" → ≥
- "Minimum" → ≥`},{id:4,title:"Example 4: Ratio and Percentage Constraints",problem:"A company produces two products. Product A and Product B. The company wants at least 40% of total production to be Product A. Total production must be at least 100 units. Product A uses 2 hours of labor per unit, Product B uses 3 hours. Available labor is 300 hours. Profit: A = ₹30, B = ₹40.",solution:`Let x = units of Product A, y = units of Product B
Maximize Z = 30x + 40y
Subject to:
2x + 3y ≤ 300 (Labor)
x + y ≥ 100 (Total production)
x ≥ 0.4(x + y) (At least 40% A)
→ 0.6x ≥ 0.4y
→ 3x ≥ 2y
x, y ≥ 0`,detailedSolution:`Step 1: Identify decision variables
x = units of Product A, y = units of Product B

Step 2: Identify the objective
Maximize profit = 30x + 40y

Step 3: Identify constraints
Labor: 2x + 3y ≤ 300
Total production: x + y ≥ 100
At least 40% A: x ≥ 0.4(x + y)
Simplify: x ≥ 0.4x + 0.4y → 0.6x ≥ 0.4y → 3x ≥ 2y
Non-negativity: x ≥ 0, y ≥ 0

Step 4: Key translation points
- "At least 40%" means ≥ 0.4 × total
- Percentage constraints need careful algebra
- Simplify to linear form`}],h=[{id:1,title:"Translation Practice 1",problem:"A bakery produces cakes and pastries. Each cake uses 2 kg of flour and 3 eggs. Each pastry uses 1 kg of flour and 2 eggs. Available: 50 kg flour and 80 eggs. Profit: Cake ₹200, Pastry ₹150. Translate into LP formulation.",hint:"Let x = cakes, y = pastries. What are the flour and egg constraints? What is the objective?",solution:`Let x = cakes, y = pastries
Maximize Z = 200x + 150y
Subject to:
2x + y ≤ 50 (Flour)
3x + 2y ≤ 80 (Eggs)
x, y ≥ 0`},{id:2,title:"Translation Practice 2",problem:"A diet must have at least 30 units of Vitamin A and 20 units of Vitamin B. Food P has 5 units of A and 2 units of B per serving, costing ₹30. Food Q has 3 units of A and 4 units of B per serving, costing ₹20. Translate into LP formulation.",hint:"Let x = servings of Food P, y = servings of Food Q. What are the vitamin constraints? What is the objective?",solution:`Let x = Food P, y = Food Q
Minimize Z = 30x + 20y
Subject to:
5x + 3y ≥ 30 (Vitamin A)
2x + 4y ≥ 20 (Vitamin B)
x, y ≥ 0`},{id:3,title:"Translation Practice 3",problem:"A factory produces two products with these conditions: Total production must be at least 50 units. Product A must be at least 30% of total production. Product A uses 2 hours, Product B uses 3 hours. Available: 150 labor hours. Profit: A = ₹100, B = ₹120. Translate into LP formulation.",hint:"Let x = Product A, y = Product B. Total production: x + y ≥ 50. 30% constraint: x ≥ 0.3(x + y).",solution:`Let x = Product A, y = Product B
Maximize Z = 100x + 120y
Subject to:
2x + 3y ≤ 150
x + y ≥ 50
x ≥ 0.3(x + y) → 0.7x ≥ 0.3y → 7x ≥ 3y
x, y ≥ 0`}],p=t=>{d(o=>({...o,[t]:!o[t]}))};return e.jsx("div",{className:"min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300",children:e.jsxs("div",{className:"max-w-6xl mx-auto px-4 py-8",children:[e.jsxs("div",{className:"text-center mb-10",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 transition-all duration-300",children:"Translating Verbal Conditions into Mathematical Constraints"}),e.jsx("p",{className:"text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto",children:"Learn how to convert word problems into mathematical LP formulations by translating verbal conditions into variables, objective functions, and constraints."})]}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-8 justify-center border-b border-gray-200 dark:border-gray-700 pb-4",children:u.map(t=>e.jsx("button",{onClick:()=>l(t.id),className:g("px-6 py-2 rounded-lg font-medium transition-all duration-300",i===t.id?"bg-amber-600 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900/30":"bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md"),children:t.label},t.id))}),e.jsxs("div",{className:"space-y-8",children:[i==="concept"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"What is Translation in LP?"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 leading-relaxed mb-4",children:"Translation in LP is the process of converting a word problem into a mathematical formulation. This involves identifying variables, the objective function, and all constraints from the verbal description. This is the most critical skill in applying LP to real-world problems."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Key Translation Skills"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Identifying decision variables"}),e.jsx("li",{children:"Recognizing objective (max/min)"}),e.jsx("li",{children:"Converting verbal constraints"}),e.jsx("li",{children:"Setting up non-negativity"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"Common Verbal Clues"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:'"Maximize" / "Minimize" → Objective'}),e.jsx("li",{children:'"At most" / "No more than" → ≤'}),e.jsx("li",{children:'"At least" / "Minimum" → ≥'}),e.jsx("li",{children:'"Available" → Resource constraint'})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Translation Guide: Verbal to Mathematical"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Verbal Phrase"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Mathematical Meaning"}),e.jsx("th",{className:"px-4 py-2 text-left text-gray-800 dark:text-gray-200",children:"Example"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"At most", "No more than"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"≤"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"x + y ≤ 10"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"At least", "Minimum"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"≥"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"x + y ≥ 8"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Exactly", "Equal to"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"="}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"x + y = 12"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Available", "Limited to"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"≤ (Resource)"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"2x + 3y ≤ 120"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Requirement", "Must have"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"≥ (Requirement)"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"4x + 2y ≥ 24"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Profit per unit"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Coefficient in objective"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Z = 40x + 50y"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Cost per unit"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Coefficient in objective"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Z = 20x + 30y"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300",children:[e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:'"Percentage", "Ratio"'}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"Linear combination"}),e.jsx("td",{className:"px-4 py-2 text-gray-700 dark:text-gray-300",children:"x ≥ 0.4(x + y)"})]})]})]})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"Steps to Translate Verbal Problems"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📖"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 1"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Read carefully and identify variables"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"🎯"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 2"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify objective (max/min)"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"📋"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 3"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Identify all constraints"})]}),e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",children:[e.jsx("div",{className:"text-4xl mb-2",children:"✅"}),e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-1",children:"Step 4"}),e.jsx("p",{className:"text-xs text-gray-600 dark:text-gray-400",children:"Add non-negativity and verify"})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"💡 Tips & Tricks for Translation"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"Professional Tips"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Underline key phrases (maximize, at least, etc.)"}),e.jsx("li",{children:"Write variables with units clearly"}),e.jsx("li",{children:"Check units are consistent"}),e.jsx("li",{children:"Simplify percentage constraints carefully"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border-l-4 border-purple-500",children:[e.jsx("h4",{className:"font-semibold text-purple-700 dark:text-purple-400 mb-2",children:"Common Mistakes"}),e.jsxs("ul",{className:"list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1",children:[e.jsx("li",{children:"Mixing up ≤ and ≥"}),e.jsx("li",{children:"Forgetting non-negativity"}),e.jsx("li",{children:"Misidentifying the objective"}),e.jsx("li",{children:"Incorrectly translating percentages"})]})]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-xl font-bold text-gray-800 dark:text-gray-200 mb-4",children:"✅ Translation Checklist"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Variables identified with units"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Objective correctly identified (max/min)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"All constraints identified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Inequality direction correct (≤ or ≥)"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Percentage constraints simplified"})]}),e.jsxs("div",{className:"flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"✓"}),e.jsx("span",{className:"text-sm text-gray-700 dark:text-gray-300",children:"Non-negativity included"})]})]})]})]}),i==="examples"&&e.jsx(e.Fragment,{children:e.jsx("div",{className:"space-y-6",children:x.map(t=>e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h4",{className:"text-lg font-bold text-gray-800 dark:text-gray-200 mb-3",children:t.title}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h5",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-2",children:"Verbal Problem"}),e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:t.problem})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h5",{className:"font-semibold text-green-700 dark:text-green-400 mb-2",children:"LP Formulation"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.solution})]})]}),e.jsx("div",{className:"mt-4 flex justify-center",children:e.jsx("button",{onClick:()=>p(t.id),className:"px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-all duration-300",children:s[t.id]?"Hide Translation Steps":"Show Translation Steps"})}),s[t.id]&&e.jsxs("div",{className:"mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h5",{className:"font-semibold text-yellow-700 dark:text-yellow-400 mb-2",children:"📝 Translation Steps"}),e.jsx("pre",{className:"text-sm font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap",children:t.detailedSolution})]})]},`example-${t.id}`))})}),i==="practice"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl",children:[e.jsx("h3",{className:"text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center",children:"Practice Problems - Translation"}),e.jsx("div",{className:"space-y-6",children:h.map(t=>e.jsxs("div",{className:"bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 transition-all duration-300 hover:shadow-md",children:[e.jsx("h4",{className:"font-semibold text-gray-800 dark:text-gray-200 mb-2",children:t.title}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-2",children:t.problem}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-3",children:"Translate this problem into an LP formulation."}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{onClick:()=>c(n===t.id?null:t.id),className:"px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-all duration-300",children:n===t.id?"Hide Formulation":"Show Formulation"}),e.jsx("button",{onClick:()=>m(a===t.id?null:t.id),className:"px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300",children:a===t.id?"Hide Hint":"Show Hint"})]}),a===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800",children:e.jsxs("p",{className:"text-sm text-gray-700 dark:text-gray-300",children:[e.jsx("span",{className:"font-semibold",children:"💡 Hint:"})," ",t.hint]})}),n===t.id&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800",children:e.jsx("p",{className:"text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono",children:t.solution})})]},t.id))})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 rounded-lg p-6 border border-amber-200 dark:border-amber-800",children:[e.jsx("h4",{className:"font-semibold text-amber-700 dark:text-amber-400 mb-2",children:"💡 Tips for Translation Practice"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Look for key words:"}),' "at most" → ≤, "at least" → ≥']}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Identify the objective:"}),' Look for "maximize" or "minimize"']}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Check units:"})," Make sure all units are consistent"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Verify each constraint:"})," Does it match the verbal condition?"]}),e.jsxs("li",{children:[e.jsx("span",{className:"font-medium",children:"Simplify percentages:"})," Convert percentage constraints to linear form"]})]})]})]})]}),e.jsx("div",{className:"mt-12",children:e.jsx(b,{title:"Translating Verbal Conditions FAQs",questions:T})}),e.jsx("div",{className:"mt-8",children:e.jsx(y,{content:C,title:"Translating Verbal Conditions into Mathematical Constraints",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Note",downloadFileName:"topic4_note.txt"})}),e.jsx("div",{className:"mt-8",children:e.jsx(f,{note:"Translation is the most critical skill in LP. I've seen students who understand the math perfectly but struggle to formulate the problem from a word description. I tell my students that translation is like learning a new language - you need to practice regularly to become fluent. The key is to look for the 'clue words' that tell you what type of constraint or objective you're dealing with. I encourage students to underline these clue words as they read and to always verify their formulation by 'translating' it back into words."})})]})})},B=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"}));export{F as T,W as a,O as b,Z as c,B as d};
