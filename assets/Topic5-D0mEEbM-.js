import{b as l,j as e,R as L}from"./vendor-react-core-B-R9HE-Z.js";import{T as k}from"./TeacherSukantaHui-kIf5Gokg.js";import{F as O}from"./FAQTemplate-16IfroqC.js";import{P as C}from"./PlainTextPrint-C6NaUtnE.js";import{E as A}from"./EditableCCodeBlock-BmQZoilv.js";import"./vendor-icons-C-6Ij7BC.js";import"./vendor-monaco-COHU6k20.js";const I=[{id:1,question:"Why is a Linked List far better than a plain coefficient array for representing a sparse polynomial like `5x^10000 + 2x^3 + 7`?",options:["A linked list stores only the 3 non-zero terms (`O(k)` memory), whereas an array needs 10,001 slots mostly filled with zeroes","Arrays cannot store negative coefficients","Linked lists evaluate `x^10000` in O(1) hardware clock cycles","Arrays only allow exponents up to 100"],answer:"A linked list stores only the 3 non-zero terms (`O(k)` memory), whereas an array needs 10,001 slots mostly filled with zeroes",explanation:"Each linked node stores both `(coeff, exp)`, completely skipping zero terms and saving massive amounts of RAM on sparse polynomials."},{id:2,question:"What fields does a Linked List node representing a single polynomial term contain?",options:["`int coeff; int exp; struct Term *next;`","`int data; struct Term *prev;`","`char name[20]; float x;`","`int index; int next_index;`"],answer:"`int coeff; int exp; struct Term *next;`",explanation:"A polynomial term `c * x^e` needs coefficient `coeff`, exponent `exp`, and `next` pointer to the following term."},{id:3,question:"Why do we keep polynomial linked lists sorted in DESCENDING order of exponents (`exp`)?",options:["So addition can merge two polynomials in a single O(N + M) two-pointer pass (just like Merge Sort's merge step), and printing starts from the highest degree term","Because C structs crash if exponents increase","So `free()` runs faster","Because `exp` cannot be 0 at the tail"],answer:"So addition can merge two polynomials in a single O(N + M) two-pointer pass (just like Merge Sort's merge step), and printing starts from the highest degree term",explanation:"Without sorted exponents, adding two polynomials would require O(N * M) nested searching instead of a linear O(N + M) merge."},{id:4,question:"During `addPolynomials(p1, p2)` when exponents are sorted descending, what happens if `p1->exp > p2->exp`?",options:["Append `(p1->coeff, p1->exp)` to the result and advance ONLY `p1 = p1->next`","Append both terms and advance both pointers","Advance ONLY `p2 = p2->next`","Add `p1->coeff + p2->coeff`"],answer:"Append `(p1->coeff, p1->exp)` to the result and advance ONLY `p1 = p1->next`",explanation:"Since `p2` is sorted descending, `p2` cannot have any term matching `p1->exp` later, so `p1`'s term goes directly into the result."},{id:5,question:"When `p1->exp == p2->exp` during Polynomial Addition and `p1->coeff + p2->coeff == 0`, what should your code do?",options:["Skip inserting a node (`0x^k` is omitted in sparse form) and advance BOTH `p1` and `p2`","Insert a node with `coeff = 0` anyway","Stop adding the rest of the polynomials","Free `p1` without advancing `p2`"],answer:"Skip inserting a node (`0x^k` is omitted in sparse form) and advance BOTH `p1` and `p2`",explanation:"A sparse polynomial never stores zero-coefficient terms (like `+4x^2` cancelling `-4x^2`)."},{id:6,question:"What is the time complexity of adding two sorted polynomial linked lists of lengths `N` and `M` using a `tail` pointer on the result list?",options:["O(N + M)","O(N * M)","O((N + M)^2)","O(log(N + M))"],answer:"O(N + M)",explanation:"Maintaining a `tail` pointer lets each append take O(1), and each step advances `p1`, `p2`, or both—at most `N + M` steps total."},{id:7,question:"Why is keeping a `tail` pointer on the result list `res` important inside `addPolynomials`?",options:["Without `tail`, calling `insertTail` from `res` every time degrades addition from O(N + M) to O((N + M)^2)","Without `tail`, `p1` and `p2` cannot be compared","C requires every linked list to have a `tail` pointer","It doubles the size of each `Term` node"],answer:"Without `tail`, calling `insertTail` from `res` every time degrades addition from O(N + M) to O((N + M)^2)",explanation:"Appending via `tail->next = node; tail = node;` keeps every append O(1) instead of walking from the beginning of `res` each time."},{id:8,question:"What happens after the main `while (p1 != NULL && p2 != NULL)` loop ends in `addPolynomials`?",options:["Copy any remaining nodes from whichever of `p1` or `p2` is still non-NULL into the result","Return immediately—any leftover terms are 0","Multiply the remaining terms","Set `res = NULL`"],answer:"Copy any remaining nodes from whichever of `p1` or `p2` is still non-NULL into the result",explanation:"If one polynomial finishes earlier (e.g., `p1` had no lower-degree terms), the remaining tail of `p2` must still be copied to `res`."},{id:9,question:"When multiplying two terms `(c1 * x^e1)` and `(c2 * x^e2)`, what are the resulting coefficient and exponent?",options:["Coefficient = `c1 * c2`, Exponent = `e1 + e2`","Coefficient = `c1 + c2`, Exponent = `e1 * e2`","Coefficient = `c1 * c2`, Exponent = `e1 * e2`","Coefficient = `c1 + c2`, Exponent = `e1 + e2`"],answer:"Coefficient = `c1 * c2`, Exponent = `e1 + e2`",explanation:"By algebra, `(c1 * x^e1) * (c2 * x^e2) = (c1 * c2) * x^(e1 + e2)`."},{id:10,question:"During Sparse Polynomial Multiplication, why do multiple pairs `(a, b)` often produce the SAME exponent `a->exp + b->exp`?",options:["For example, `(x^2 + x)(x + 1)` produces `x^2 * 1` and `x * x`—both with exponent `2`—so like exponents must be combined!","Only when coefficients are negative","It only happens if the input polynomials were unsorted","Two pairs can never produce the same exponent"],answer:"For example, `(x^2 + x)(x + 1)` produces `x^2 * 1` and `x * x`—both with exponent `2`—so like exponents must be combined!",explanation:"`insertTermSorted` checks if `curr->exp == exp`; if so, it adds `curr->coeff += coeff` instead of creating a duplicate `x^2` node."},{id:11,question:"In `insertTermSorted`, if adding to an existing matching exponent makes `curr->coeff == 0` (e.g., `+5x^2 + (-5x^2)`), what must happen?",options:["Unlink `curr` from the list and call `free(curr)` so no zero-term node remains","Leave `0x^2` in the list","Set `curr->exp = -1`","Delete the entire list"],answer:"Unlink `curr` from the list and call `free(curr)` so no zero-term node remains",explanation:"Maintaining the sparse invariant means removing terms that cancel to 0 and freeing their heap memory immediately."},{id:12,question:"On a 64-bit GCC compiler, what is `sizeof(struct Term)` for `{ int coeff; int exp; struct Term *next; }`?",options:["16 bytes (4B `coeff` + 4B `exp` = 8B, followed by 8B `*next` with ZERO padding!)","24 bytes","12 bytes","32 bytes"],answer:"16 bytes (4B `coeff` + 4B `exp` = 8B, followed by 8B `*next` with ZERO padding!)",explanation:"Two 4-byte `int`s pack cleanly into the first 8 bytes, so `*next` naturally lands at offset +8 with zero wasted padding bytes!"},{id:13,question:"What is the worst-case number of raw product pairs generated when multiplying a polynomial with `N` terms by one with `M` terms?",options:["`N * M` raw pairs","`N + M` pairs","`max(N, M)` pairs","`2^(N+M)` pairs"],answer:"`N * M` raw pairs",explanation:"Every term in `P1` (`N` terms) multiplies every term in `P2` (`M` terms), producing `N * M` products before combining like exponents."},{id:14,question:"If `P1` has `N` terms and `P2` has `M` terms, what is the maximum number of terms in the final simplified sum `P1 + P2`?",options:["`N + M` (when no exponents overlap)","`N * M`","`max(N, M)`","`N - M`"],answer:"`N + M` (when no exponents overlap)",explanation:"If all exponents in `P1` and `P2` are distinct, every term survives into the sum (`N + M` nodes)."},{id:15,question:"Why does `addPolynomials` create NEW nodes for the sum instead of splicing `p1`'s and `p2`'s existing nodes directly?",options:["So `p1` and `p2` remain intact and unmodified—and can be printed, reused, or freed independently without Double-Free bugs!","Because C does not allow two pointers to point to the same node","Because `p1` nodes live on the stack","To make addition O(N^2)"],answer:"So `p1` and `p2` remain intact and unmodified—and can be printed, reused, or freed independently without Double-Free bugs!",explanation:"Sharing nodes across `p1`, `p2`, and `sum` would cause `freePoly(&p1)` and `freePoly(&sum)` to double-free the same addresses!"},{id:16,question:"If you represent `P(x) = 0` (the zero polynomial) in this sparse linked list design, what is `head`?",options:["`NULL` (0 nodes)","A single node `{0, 0, NULL}`","An infinite circular list","Unallocated garbage"],answer:"`NULL` (0 nodes)",explanation:"Since zero-coefficient terms are never stored, the zero polynomial is naturally `NULL`."},{id:17,question:"How can Sparse Polynomial Multiplication be sped up from `O(N * M * (N + M))` to `O(N * M log(N * M))` for very large polynomials?",options:["Append all `N * M` raw product terms into a list without sorting, Merge Sort that list by `exp` descending, then do a single linear pass to merge duplicate exponents","Use a Bubble Sort inside the inner loop","Use `realloc()` on every term","Multiply in ascending order instead of descending"],answer:"Append all `N * M` raw product terms into a list without sorting, Merge Sort that list by `exp` descending, then do a single linear pass to merge duplicate exponents",explanation:"Merge Sort on linked lists runs in `O(K log K)` with `O(1)` extra node memory (here `K = N * M`), beating repeated sorted insertion on huge inputs!"},{id:18,question:"What is the time complexity to evaluate `P(x)` at a given value `x` for a sparse polynomial linked list of `N` terms?",options:["O(N * log(max_exp)) using binary exponentiation (or O(N) if exponents are consecutive using Horner's rule)","O(1)","O(2^N)","O(N^3)"],answer:"O(N * log(max_exp)) using binary exponentiation (or O(N) if exponents are consecutive using Horner's rule)",explanation:"Each of the `N` terms computes `coeff * pow(x, exp)`. Using fast exponentiation (`O(log exp)`), each term is fast even when `exp = 1,000,000`."},{id:19,question:"In `insertTermSorted(&head, coeff, exp)`, why is `if (coeff == 0) return;` checked at the very top?",options:["To avoid allocating a useless zero-coefficient node or wasting a search traversal","Because `0` cannot be stored in an `int`","Because `exp` would become negative","To prevent struct padding"],answer:"To avoid allocating a useless zero-coefficient node or wasting a search traversal",explanation:"Adding `0 * x^k` changes nothing, so returning immediately preserves sparsity and saves work."},{id:20,question:"Suppose `P1 = 5x^3 + 2x` and `P2 = 4x^2 + 3`. In step 1 of `addPolynomials(P1, P2)`, which node is chosen and why?",options:["`5x^3` from `P1`, because `3 > 2` (`p1->exp > p2->exp`)","`4x^2` from `P2`, because `4 < 5`","`3` from `P2`, because `0 < 3`","`5x^3 + 4x^2 = 9x^5`"],answer:"`5x^3` from `P1`, because `3 > 2` (`p1->exp > p2->exp`)",explanation:"The merge always picks the term with the larger exponent first to keep the result sorted in descending order."},{id:21,question:"In `Topic 5`'s C demo, if `insertTermSorted` deletes the HEAD node because `curr->coeff` became `0`, what happens?",options:["`prev == NULL`, so `*headRef = curr->next;` updates `head` before `free(curr)`","It skips updating `head` and segfaults","It sets `head->coeff = 1`","It breaks out of `main()`"],answer:"`prev == NULL`, so `*headRef = curr->next;` updates `head` before `free(curr)`",explanation:"Handling `if (prev == NULL) *headRef = curr->next;` avoids `NULL->next` when the cancelled term happens to be the leading term."},{id:22,question:"How would you implement Polynomial Subtraction `P1(x) - P2(x)` cleanly using `addPolynomials`?",options:["Same 3-case merge, except negate `p2`'s coefficient (`-p2->coeff`) whenever taking or subtracting a term from `p2`","Multiply `P1` and `P2` first","Reverse `P2` before adding","Subtract exponents instead of coefficients"],answer:"Same 3-case merge, except negate `p2`'s coefficient (`-p2->coeff`) whenever taking or subtracting a term from `p2`",explanation:"`P1 - P2 = P1 + (-P2)`, so negating `p2->coeff` handles subtraction in the exact same O(N + M) merge!"},{id:23,question:"Can a sparse polynomial linked list represent negative exponents (Laurent polynomials like `3x^-2`)?",options:["Yes! Because `exp` is a signed `int`, negative exponents work automatically without any array-index errors","No, negative exponents cause negative array indexing crashes","Only if `coeff` is also negative","Only in Doubly Linked Lists"],answer:"Yes! Because `exp` is a signed `int`, negative exponents work automatically without any array-index errors",explanation:"Arrays cannot have negative indices like `arr[-2]`, whereas a linked list node stores `exp = -2` as an ordinary integer!"},{id:24,question:"Why must `freePoly(&p1); freePoly(&p2); freePoly(&sum); freePoly(&prod);` all be called before `main()` exits?",options:["Each polynomial owns its own heap-allocated `Term` nodes; freeing all four ensures 0 bytes leaked in Valgrind/ASan","Calling `freePoly(&sum)` automatically frees `p1` and `p2`","Only `prod` lives on the heap","`freePoly` resets `coeff` to 0 without freeing memory"],answer:"Each polynomial owns its own heap-allocated `Term` nodes; freeing all four ensures 0 bytes leaked in Valgrind/ASan",explanation:"Because `addPolynomials` and `multiplyPolynomials` allocate fresh result lists, all four independent chains must be freed."},{id:25,question:"Which algorithmic pattern is Polynomial Addition an exact application of?",options:["The Two-Pointer Sorted Merge pattern (identical to merging two sorted arrays/lists in Merge Sort)","Floyd's Cycle Detection","Depth-First Search","LIFO Stack Expression Evaluation"],answer:"The Two-Pointer Sorted Merge pattern (identical to merging two sorted arrays/lists in Merge Sort)",explanation:"Both `P1` and `P2` are sorted by `exp` descending, so comparing `p1->exp` vs `p2->exp` merges them in a single O(N + M) scan."}],E=`================================================================================\r
CODER & ACCOTAX - PRINTABLE STUDY NOTE\r
Subject: Data Structures & Algorithms in C\r
Module: Singly, Doubly & Circular Linked Lists (001_002)\r
Topic 5: Polynomial Addition & Sparse Multiplication via Sorted Linked Nodes\r
Mentor: Sukanta Hui (Barrackpore, West Bengal)\r
================================================================================\r
\r
1. WHY LINKED LISTS BEAT ARRAYS FOR SPARSE POLYNOMIALS\r
--------------------------------------------------------------------------------\r
Consider P(x) = 5x^1000 + 3x^2 + 1:\r
  • Array approach: Needs an array of size 1001, where 998 entries are 0!\r
  • Linked List approach: Stores ONLY the 3 non-zero terms:\r
      [5 | 1000] -> [3 | 2] -> [1 | 0] -> NULL\r
\r
Node Definition:\r
  struct Term {\r
      int coeff;          // Non-zero coefficient\r
      int exp;            // Exponent (kept sorted descending)\r
      struct Term *next;\r
  };\r
\r
2. POLYNOMIAL ADDITION — TWO-POINTER MERGE IN O(N + M)\r
--------------------------------------------------------------------------------\r
Compare \`p1->exp\` and \`p2->exp\`:\r
  • Case 1 (\`p1->exp > p2->exp\`): Copy \`p1\` term to result, advance \`p1\`.\r
  • Case 2 (\`p1->exp < p2->exp\`): Copy \`p2\` term to result, advance \`p2\`.\r
  • Case 3 (\`p1->exp == p2->exp\`): Compute \`sum = p1->coeff + p2->coeff\`.\r
      - If \`sum != 0\`, append \`(sum, exp)\` to result.\r
      - If \`sum == 0\`, SKIP (terms cancelled out)!\r
      - Advance BOTH \`p1\` and \`p2\`.\r
\r
3. SPARSE POLYNOMIAL MULTIPLICATION\r
--------------------------------------------------------------------------------\r
For every term \`a\` in P1 and every term \`b\` in P2:\r
  • Product term = \`(a->coeff * b->coeff) * x^(a->exp + b->exp)\`.\r
  • Insert into sorted result list, combining coefficients if exponent matches\r
    and deleting the node if the combined coefficient becomes 0!\r
  • Time Complexity:\r
      - Using sorted insertion: O(N * M * (N + M)) or O(N^2 * M^2) worst case\r
        (can be improved to O(N*M log(N*M)) using Merge Sort on product terms).\r
\r
================================================================================\r
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India\r
================================================================================\r
`,S=`/**\r
 * ============================================================================\r
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)\r
 * Mentor: Sukanta Hui\r
 * Topic 5: Example & Discussion — Sparse Polynomial Addition & Multiplication\r
 *          using Sorted Linked Nodes\r
 * ============================================================================\r
 */\r
\r
#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct Term {\r
    int coeff;\r
    int exp;\r
    struct Term *next;\r
} Term;\r
\r
Term* createTerm(int coeff, int exp) {\r
    Term *t = (Term *)malloc(sizeof(*t));\r
    if (!t) exit(EXIT_FAILURE);\r
    t->coeff = coeff;\r
    t->exp = exp;\r
    t->next = NULL;\r
    return t;\r
}\r
\r
// Insert term keeping exponents sorted DESCENDING and combining like exponents!\r
void insertTermSorted(Term **headRef, int coeff, int exp) {\r
    if (coeff == 0) return; // Never store zero-coefficient terms in a sparse list!\r
\r
    // Case 1: Empty list or new exponent is larger than head's exponent\r
    if (*headRef == NULL || exp > (*headRef)->exp) {\r
        Term *newTerm = createTerm(coeff, exp);\r
        newTerm->next = *headRef;\r
        *headRef = newTerm;\r
        return;\r
    }\r
\r
    Term *curr = *headRef;\r
    Term *prev = NULL;\r
    while (curr != NULL && curr->exp > exp) {\r
        prev = curr;\r
        curr = curr->next;\r
    }\r
\r
    // Case 2: Matching exponent found -> add coefficients in-place!\r
    if (curr != NULL && curr->exp == exp) {\r
        curr->coeff += coeff;\r
        if (curr->coeff == 0) {\r
            // Terms cancelled out -> unlink and free!\r
            if (prev == NULL) *headRef = curr->next;\r
            else prev->next = curr->next;\r
            free(curr);\r
        }\r
        return;\r
    }\r
\r
    // Case 3: Insert new term between prev and curr\r
    Term *newTerm = createTerm(coeff, exp);\r
    newTerm->next = curr;\r
    prev->next = newTerm;\r
}\r
\r
// Polynomial Addition: Two-pointer merge in O(N + M) time\r
Term* addPolynomials(const Term *p1, const Term *p2) {\r
    Term *res = NULL;\r
    Term *tail = NULL;\r
\r
    while (p1 != NULL && p2 != NULL) {\r
        int c = 0, e = 0;\r
        if (p1->exp > p2->exp) {\r
            c = p1->coeff; e = p1->exp; p1 = p1->next;\r
        } else if (p1->exp < p2->exp) {\r
            c = p2->coeff; e = p2->exp; p2 = p2->next;\r
        } else {\r
            c = p1->coeff + p2->coeff;\r
            e = p1->exp;\r
            p1 = p1->next;\r
            p2 = p2->next;\r
        }\r
        if (c != 0) {\r
            Term *node = createTerm(c, e);\r
            if (!res) res = tail = node;\r
            else { tail->next = node; tail = node; }\r
        }\r
    }\r
    while (p1 != NULL) {\r
        Term *node = createTerm(p1->coeff, p1->exp);\r
        if (!res) res = tail = node; else { tail->next = node; tail = node; }\r
        p1 = p1->next;\r
    }\r
    while (p2 != NULL) {\r
        Term *node = createTerm(p2->coeff, p2->exp);\r
        if (!res) res = tail = node; else { tail->next = node; tail = node; }\r
        p2 = p2->next;\r
    }\r
    return res;\r
}\r
\r
// Sparse Polynomial Multiplication: Multiply every pair & combine like exponents\r
Term* multiplyPolynomials(const Term *p1, const Term *p2) {\r
    Term *product = NULL;\r
    for (const Term *a = p1; a != NULL; a = a->next) {\r
        for (const Term *b = p2; b != NULL; b = b->next) {\r
            insertTermSorted(&product, a->coeff * b->coeff, a->exp + b->exp);\r
        }\r
    }\r
    return product;\r
}\r
\r
void printPoly(const Term *p, const char *label) {\r
    printf("%s = ", label);\r
    if (!p) { printf("0\\n"); return; }\r
    while (p != NULL) {\r
        printf("%dx^%d", p->coeff, p->exp);\r
        if (p->next != NULL) printf(" + ");\r
        p = p->next;\r
    }\r
    printf("\\n");\r
}\r
\r
void freePoly(Term **headRef) {\r
    Term *curr = *headRef;\r
    while (curr != NULL) {\r
        Term *tmp = curr->next;\r
        free(curr);\r
        curr = tmp;\r
    }\r
    *headRef = NULL;\r
}\r
\r
int main(void) {\r
    Term *p1 = NULL, *p2 = NULL;\r
\r
    // P1(x) = 5x^100 + 4x^2 + 2\r
    insertTermSorted(&p1, 5, 100);\r
    insertTermSorted(&p1, 4, 2);\r
    insertTermSorted(&p1, 2, 0);\r
\r
    // P2(x) = 3x^100 - 4x^2 + 7x + 1\r
    insertTermSorted(&p2, 3, 100);\r
    insertTermSorted(&p2, -4, 2);\r
    insertTermSorted(&p2, 7, 1);\r
    insertTermSorted(&p2, 1, 0);\r
\r
    printPoly(p1, "P1(x)");\r
    printPoly(p2, "P2(x)");\r
\r
    Term *sum = addPolynomials(p1, p2);\r
    printPoly(sum, "P1 + P2");\r
\r
    Term *prod = multiplyPolynomials(p1, p2);\r
    printPoly(prod, "P1 * P2");\r
\r
    freePoly(&p1);\r
    freePoly(&p2);\r
    freePoly(&sum);\r
    freePoly(&prod);\r
    return 0;\r
}\r
`,w={sparse:{label:"Sparse & Cancellation (5x¹⁰⁰ + 4x² + 2) + (3x¹⁰⁰ - 4x² + 7x + 1)",p1:[{coeff:5,exp:100},{coeff:4,exp:2},{coeff:2,exp:0}],p2:[{coeff:3,exp:100},{coeff:-4,exp:2},{coeff:7,exp:1},{coeff:1,exp:0}]},classic:{label:"Classic Classroom (5x³ + 4x² + 2) + (5x² + 5x + 1)",p1:[{coeff:5,exp:3},{coeff:4,exp:2},{coeff:2,exp:0}],p2:[{coeff:5,exp:2},{coeff:5,exp:1},{coeff:1,exp:0}]}};function U(h,d){const u=new Map;for(const r of h)for(const a of d){const o=r.exp+a.exp;u.set(o,(u.get(o)||0)+r.coeff*a.coeff)}return Array.from(u.entries()).filter(([,r])=>r!==0).sort((r,a)=>a[0]-r[0]).map(([r,a])=>({coeff:a,exp:r}))}function F(){const h=l.useRef([]),[d,u]=l.useState("sparse"),[r,a]=l.useState(0),[o,g]=l.useState(0),[b,f]=l.useState([]),[i,v]=l.useState("add"),[P,p]=l.useState("Pointers p1 and p2 sit at the highest exponents. Click 'Step Merge (+)' to watch O(N + M) addition!"),c=w[d].p1,x=w[d].p2,T=r>=c.length&&o>=x.length,N=U(c,x);l.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.08});return h.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const m=n=>{n&&!h.current.includes(n)&&h.current.push(n)},j=(n=d)=>{u(n),a(0),g(0),f([]),p("Merge reset! Click 'Step Merge (+)' to compare p1->exp and p2->exp one node at a time.")},M=()=>{if(!T){if(r<c.length&&o<x.length){const n=c[r],t=x[o];if(n.exp>t.exp)f(s=>[...s,n]),a(r+1),p(`Case 1 (p1->exp ${n.exp} > p2->exp ${t.exp}): Copied ${n.coeff}x^${n.exp} to sum and advanced p1.`);else if(n.exp<t.exp)f(s=>[...s,t]),g(o+1),p(`Case 2 (p1->exp ${n.exp} < p2->exp ${t.exp}): Copied ${t.coeff}x^${t.exp} to sum and advanced p2.`);else{const s=n.coeff+t.coeff;a(r+1),g(o+1),s===0?p(`Case 3 (exp == ${n.exp}): ${n.coeff} + (${t.coeff}) = 0! Terms CANCELLED OUT (skipped node!) and advanced both p1 & p2.`):(f(y=>[...y,{coeff:s,exp:n.exp}]),p(`Case 3 (exp == ${n.exp}): Summed coefficients ${n.coeff} + (${t.coeff}) = ${s}x^${n.exp} and advanced both p1 & p2.`))}}else if(r<c.length){const n=c[r];f(t=>[...t,n]),a(r+1),p(`p2 finished — copied remaining p1 term ${n.coeff}x^${n.exp}.`)}else if(o<x.length){const n=x[o];f(t=>[...t,n]),g(o+1),p(`p1 finished — copied remaining p2 term ${n.coeff}x^${n.exp}.`)}}};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section { opacity: 0.99; transform: translateY(0); transition: opacity 0.4s ease-out, transform 0.4s ease-out; }
        .reveal-section.is-visible { opacity: 1; transform: translateY(0); }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Module 001_002 · Topic 5"})]}),e.jsx("h1",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Sparse Polynomial Addition & Multiplication with Sorted Linked Nodes"}),e.jsxs("p",{className:"text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed",children:["Why waste 10,000 array slots on ",e.jsx("code",{className:"text-amber-300 font-mono",children:"5x^10000 + 2"}),"? Store only non-zero ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"[coeff | exp | next]"})," nodes and merge them like Merge Sort!"]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course: DSA-C-105"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/95 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"🧮"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Why Sparse Linked Lists Crush Coefficient Arrays"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Real-World Symbolic Algebra & Memory Savings"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-rose-400 font-bold",children:"1. The Array Waste Problem"}),e.jsxs("p",{className:"leading-relaxed",children:["To store ",e.jsx("code",{className:"font-mono text-amber-300",children:"5x^100 + 2"})," in an array ",e.jsx("code",{className:"font-mono",children:"poly[101]"}),", you allocate 101 integers where ",e.jsx("strong",{children:"99 of them are 0"}),"! Linked nodes store ONLY the 2 non-zero terms."]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-cyan-400 font-bold",children:"2. Zero Padding Node Layout"}),e.jsxs("p",{className:"leading-relaxed",children:[e.jsx("code",{className:"font-mono text-cyan-300",children:"struct Term { int coeff; int exp; struct Term *next; }"})," packs two 4-byte ints (8B) + one 8-byte pointer (8B) = ",e.jsx("strong",{children:"16 bytes with 0 padding waste"}),"!"]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2",children:[e.jsx("div",{className:"text-emerald-400 font-bold",children:"3. 3-Case Sorted Merge"}),e.jsxs("p",{className:"leading-relaxed",children:["Because exponents stay sorted descending, adding two polynomials compares ",e.jsx("code",{className:"font-mono",children:"p1->exp"})," vs ",e.jsx("code",{className:"font-mono",children:"p2->exp"})," in a single ",e.jsx("strong",{children:"O(N + M)"})," walk!"]})]})]}),e.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-sm sm:text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm border-l-2 border-cyan-500/40 pl-4 py-1 text-slate-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsxs("em",{children:['"Sir, what if ',e.jsx("code",{className:"text-cyan-300 font-mono",children:"+4x²"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"-4x²"}),' cancel out to 0 during addition or multiplication?"']})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsxs("em",{children:['"Never create a ',e.jsx("code",{className:"font-mono",children:"0x²"})," node! In addition, skip appending when ",e.jsx("code",{className:"font-mono",children:"sum == 0"}),". In multiplication, if ",e.jsx("code",{className:"font-mono",children:"curr->coeff"})," drops to 0, unlink and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"free(curr)"}),' immediately!"']})]})]})]})]})}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive Polynomial Linked List Merge Lab"]}),e.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Watch how sorted descending exponents let ",e.jsx("code",{className:"text-cyan-300 font-mono",children:"p1"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"p2"})," merge in O(N + M) time."]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs font-mono",children:[e.jsx("button",{onClick:()=>v("add"),className:`px-3 py-1.5 rounded-lg border transition ${i==="add"?"bg-cyan-500 text-slate-950 font-bold border-cyan-400":"bg-slate-950 text-slate-300 border-slate-800"}`,children:"Addition (Step-by-Step)"}),e.jsx("button",{onClick:()=>v("multiply"),className:`px-3 py-1.5 rounded-lg border transition ${i==="multiply"?"bg-purple-500 text-slate-950 font-bold border-purple-400":"bg-slate-950 text-slate-300 border-slate-800"}`,children:"Multiplication (P1 × P2)"})]})]}),e.jsx("div",{className:"flex flex-wrap gap-2 text-xs",children:Object.entries(w).map(([n,t])=>e.jsx("button",{onClick:()=>j(n),className:`px-3 py-1.5 rounded-xl border transition font-mono ${d===n?"bg-slate-800 border-cyan-400 text-cyan-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:t.label},n))}),e.jsxs("div",{className:"space-y-4 bg-slate-950/90 p-5 rounded-2xl border border-slate-800 overflow-x-auto",children:[[{name:"P1(x)",list:c,ptrIdx:r,ptrName:"p1",color:"cyan"},{name:"P2(x)",list:x,ptrIdx:o,ptrName:"p2",color:"sky"}].map(n=>e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx("span",{className:"w-14 text-xs font-mono font-bold text-slate-300",children:n.name}),n.list.map((t,s)=>{const y=i==="add"&&s===n.ptrIdx;return e.jsxs(L.Fragment,{children:[e.jsxs("div",{className:"flex flex-col items-center",children:[y&&e.jsxs("span",{className:"text-[10px] font-mono font-bold text-amber-300 mb-0.5",children:["▼ ",n.ptrName]}),e.jsxs("div",{className:`px-3 py-1.5 rounded-xl border font-mono text-xs transition-all ${y?"border-amber-400 bg-amber-950/50 text-white scale-105":s<n.ptrIdx&&i==="add"?"border-slate-800 bg-slate-900/40 text-slate-500":"border-slate-700 bg-slate-900 text-slate-200"}`,children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:t.coeff}),e.jsx("span",{className:"text-slate-400",children:" | "}),e.jsxs("span",{className:"text-cyan-300",children:["x^",t.exp]})]})]}),e.jsx("span",{className:"text-slate-600 font-bold",children:"→"})]},s)}),e.jsx("span",{className:"text-xs font-mono text-rose-400",children:"NULL"})]},n.name)),e.jsxs("div",{className:"pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2.5",children:[e.jsx("span",{className:"w-14 text-xs font-mono font-bold text-emerald-300",children:i==="add"?"SUM":"PROD"}),(i==="add"?b:N).length===0?e.jsx("span",{className:"text-xs font-mono text-slate-500 italic",children:i==="add"?"(Click 'Step Merge (+)' below to build the sum list)":"0"}):(i==="add"?b:N).map((n,t)=>e.jsxs(L.Fragment,{children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-xl border border-emerald-500/50 bg-emerald-950/30 font-mono text-xs text-white",children:[e.jsx("span",{className:"text-emerald-300 font-bold",children:n.coeff}),e.jsx("span",{className:"text-slate-400",children:" | "}),e.jsxs("span",{className:"text-cyan-300",children:["x^",n.exp]})]}),e.jsx("span",{className:"text-emerald-500 font-bold",children:"→"})]},t)),(i==="add"?b:N).length>0&&e.jsx("span",{className:"text-xs font-mono text-rose-400",children:"NULL"})]})]}),i==="add"?e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx("button",{onClick:M,disabled:T,className:"px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs sm:text-sm transition",children:"⏭️ Step Merge (+)"}),e.jsx("button",{onClick:()=>j(d),className:"px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs sm:text-sm border border-slate-800 transition",children:"Reset Merge"})]}):e.jsxs("div",{className:"text-xs text-slate-300 bg-purple-950/30 border border-purple-500/30 rounded-xl p-3.5",children:["Every term in ",e.jsx("strong",{children:"P1"})," multiplies every term in ",e.jsx("strong",{children:"P2"})," (",e.jsx("code",{className:"font-mono text-purple-300",children:"(c1·c2)x^(e1+e2)"}),"), and ",e.jsx("code",{className:"font-mono",children:"insertTermSorted()"})," automatically combines matching exponents and cancels zero terms!"]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-300 flex items-start gap-2.5",children:[e.jsx("span",{children:"💡"}),e.jsx("span",{children:P})]})]})}),e.jsxs("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable C Implementation (Addition + Multiplication)"]}),e.jsx(A,{code:S,initialCode:S,title:"ExampleDiscussionPolynomialAddDemo.c"})]}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(O,{questions:I})}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(C,{content:E,title:"DSA Topic Note: Sparse Polynomial Addition & Multiplication using Sorted Linked Nodes"})}),e.jsx("section",{ref:m,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(k,{})})]})]})}export{F as default};
