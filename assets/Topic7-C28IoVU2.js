import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-08",a="ICSE Class IX Test Paper 8 — Short-Circuit Logic, Character/Vowel switch & Fibonacci Series",s="45 Minutes",i=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. In `false && (++x > 0)`, what happens to `x`?\n(a) Increments by 1\n(b) Remains unchanged due to short-circuiting\n(c) Decrements by 1\n(d) Causes runtime error",answer:"**Correct Answer: (b) Remains unchanged due to short-circuiting**\n\n**Explanation:** Because the left operand of `&&` is already `false`, Java skips evaluating `(++x > 0)` altogether.",hint:"&& short-circuits when left side is false.",marks:1},{q:'2. Which escape sequence prints a literal double quote `"` inside a Java string?\n(a) `\\\'`\n(b) `\\"`\n(c) `//"`\n(d) `\\q`',answer:'**Correct Answer: (b) `\\"`**\n\n**Explanation:** Prefixing `"` with a backslash escapes it so it prints as part of the string.',hint:"Backslash before double quote.",marks:1},{q:"3. What does `switch` check between selector and `case` constants?\n(a) `<`\n(b) `>`\n(c) `==` (exact equality)\n(d) `!=`",answer:"**Correct Answer: (c) `==` (exact equality)**\n\n**Explanation:** `switch` tests exact equality against compile-time constant case values (and cannot test range conditions like `x > 10`).",hint:"switch only checks equality.",marks:1},{q:'4. What is the output of `System.out.println(10 % 3 + " " + -10 % 3);`?\n(a) `1 1`\n(b) `1 -1`\n(c) `-1 1`\n(d) `1 2`',answer:"**Correct Answer: (b) `1 -1`**\n\n**Explanation:** In Java, remainder keeps the sign of the dividend (`-10`): `10 % 3 = 1` and `-10 % 3 = -1`.",hint:"Sign of % result matches the left operand.",marks:1},{q:"5. What is printed by `for (int i = 1; i <= 3; i++); System.out.print(i);`?\n(a) `123`\n(b) `4`\n(c) Compilation Error (`i` out of scope)\n(d) `3`",answer:"**Correct Answer: (c) Compilation Error (`i` out of scope)**\n\n**Explanation:** Because `i` is declared in the `for` header and the loop ends at `;`, `i` is out of scope on the `System.out.print(i)` line.",hint:"Check scope of loop variable i.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:'1. Predict the output:\n```java\nint a = 5, b = 10;\nif (a > 0 || ++b > 10) {\n    System.out.println(a + " " + b);\n}\n```',answer:"**Output:** `5 10`\n\n**Explanation:** `a > 0` (`5 > 0`) is `true`, so `||` short-circuits and `++b > 10` is NEVER evaluated! Hence `b` stays `10`.",hint:"|| skips right side when left side is true.",marks:2},{q:'2. Write a `switch` snippet (assuming `char ch` is a lowercase alphabet) to display `"Vowel"` if `ch` is a vowel and `"Consonant"` otherwise.',answer:`\`\`\`java
switch (ch) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        System.out.println("Vowel");
        break;
    default:
        System.out.println("Consonant");
}
\`\`\``,hint:"Group the five vowel cases with fall-through.",marks:2},{q:`3. Trace the \`while\` loop output:
\`\`\`java
int a = 0, b = 1;
while (a <= 10) {
    System.out.print(a + " ");
    int c = a + b;
    a = b;
    b = c;
}
\`\`\``,answer:"**Output:** `0 1 1 2 3 5 8 `\n\n**Dry Run:** Generates Fibonacci numbers `<= 10`. Next value `a` becomes `13`, failing `a <= 10`.",hint:"Fibonacci sequence.",marks:2},{q:'4. Correct the two errors in the following snippet:\n```java\nboolean flag = 1;\nif (flag = true) {\n    System.out.println("Active");\n}\n```',answer:"**Errors:**\n1. `boolean flag = 1;` is invalid (`1` is `int`, not `boolean`). Use `boolean flag = true;`.\n2. `if (flag = true)` assigns instead of comparing; use `if (flag == true)` or simply `if (flag)`.",hint:"Java booleans cannot take integer 1.",marks:2},{q:"5. Explain the purpose of `Scanner.next().charAt(0)` when taking single-character input in Java.",answer:"**Explanation:** `Scanner` has no built-in `nextChar()` method. `sc.next()` reads the next whitespace-delimited token as a `String`, and `.charAt(0)` extracts the first character (at index `0`) as a `char`.",hint:"Scanner reads String tokens, charAt(0) extracts index 0.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a single character `ch` and using `if-else-if` classify whether it is:\n- Uppercase Letter (`A–Z`)\n- Lowercase Letter (`a–z`)\n- Digit (`0–9`)\n- Special Symbol / Whitespace\n*(Use ASCII relational comparisons directly)*",answer:`\`\`\`java
import java.util.Scanner;

public class CharClassifier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a character: ");
        char ch = sc.next().charAt(0);

        if (ch >= 'A' && ch <= 'Z') {
            System.out.println(ch + " is an Uppercase Letter.");
        } else if (ch >= 'a' && ch <= 'z') {
            System.out.println(ch + " is a Lowercase Letter.");
        } else if (ch >= '0' && ch <= '9') {
            System.out.println(ch + " is a Digit.");
        } else {
            System.out.println(ch + " is a Special Character.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Compare ch directly against character bounds 'A'..'Z', 'a'..'z', '0'..'9'.",marks:5},{q:"Write a Java program to print the **first `N` terms of the Fibonacci series** (`0, 1, 1, 2, 3, 5, 8, ...`) AND display the **sum of all `N` printed terms**.",answer:`\`\`\`java
import java.util.Scanner;

public class FibonacciSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of terms N: ");
        int n = sc.nextInt();

        if (n <= 0) {
            System.out.println("Please enter a positive integer.");
        } else {
            long a = 0, b = 1, sum = 0;
            System.out.print("Fibonacci Series: ");
            for (int i = 1; i <= n; i++) {
                System.out.print(a + (i < n ? ", " : ""));
                sum += a;
                long next = a + b;
                a = b;
                b = next;
            }
            System.out.println("\\nSum of first " + n + " terms = " + sum);
        }
        sc.close();
    }
}
\`\`\``,hint:"Accumulate term `a` into `sum` before advancing `a = b; b = next;`.",marks:5}]}],l={paperId:t,title:a,duration:s,totalMarks:i,prerequisites:r,instructions:o,sections:c};function f(){return n.jsx(e,{paperData:l,paperNumber:8,totalPapers:30})}export{f as default};
