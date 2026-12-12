import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as e}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const t="ICSE-IX-UTL-17",a="ICSE Class IX Test Paper 17 — Switch Constraints, Weight Slabs, Ternary Nesting & Duck Number Check",i="45 Minutes",s=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the maximum positive value an `int` can store in Java (approx)?\n(a) `32,767`\n(b) `2^31 - 1` (~2.14 billion)\n(c) `2^16`\n(d) `127`",answer:"**Correct Answer: (b) `2^31 - 1` (~2.14 billion)**\n\n**Explanation:** A 32-bit signed `int` ranges from `-2,147,483,648` to `2,147,483,647`.",hint:"31 value bits + 1 sign bit.",marks:1},{q:"2. Which escape sequence produces a single quote `'` literal?\n(a) `\\\"`\n(b) `\\'`\n(c) `//'`\n(d) `\\s`",answer:"**Correct Answer: (b) `\\'`**\n\n**Explanation:** Used inside `char q = '\\'';` or Strings.",hint:"Backslash before single quote.",marks:1},{q:'3. In `if (a > b) System.out.println("A"); System.out.println("B");`, which line runs when `a <= b`?\n(a) Both A and B\n(b) Only A\n(c) Only B\n(d) Neither',answer:'**Correct Answer: (c) Only B**\n\n**Explanation:** Without `{ }`, `if` controls ONLY the very next statement (`println("A")`), so `println("B")` always executes.',hint:"Missing braces!",marks:1},{q:"4. What is the output of `System.out.println(true && !false);`?\n(a) `true`\n(b) `false`\n(c) `0`\n(d) Compile error",answer:"**Correct Answer: (a) `true`**\n\n**Explanation:** `!false` is `true`, and `true && true` is `true`.",hint:"!false becomes true.",marks:1},{q:"5. Which loop statement executes an update expression automatically at the end of every pass?\n(a) `while`\n(b) `do-while`\n(c) `for`\n(d) `if`",answer:"**Correct Answer: (c) `for`**\n\n**Explanation:** The `for (init; cond; update)` header executes `update` automatically after each iteration.",hint:"Three-part header loop.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
int x = 2;
switch (x) {
    case 1: x += 3;
    case 2: x += 5;
    case 3: x += 2; break;
    default: x += 10;
}
System.out.println(x);
\`\`\``,answer:"**Output:** `9`\n\n**Dry Run:** Matches `case 2`: `x = 2 + 5 = 7`. Falls through to `case 3` (no break in `case 2`): `x = 7 + 2 = 9`, then hits `break`.",hint:"Case 2 falls through into Case 3.",marks:2},{q:'2. Rewrite this `do-while` loop using `while` without changing its output:\n```java\nint i = 5;\ndo {\n    System.out.print(i + " ");\n    i += 5;\n} while (i <= 20);\n```',answer:'```java\nint i = 5;\nwhile (i <= 20) {\n    System.out.print(i + " ");\n    i += 5;\n}\n```',hint:"Both print 5 10 15 20.",marks:2},{q:"3. Evaluate `ans` when `a = 5, b = 3`:\n```java\nint ans = a % b + b % a;\n```",answer:"**Answer:** `ans = 5`\n\n**Explanation:** `5 % 3 = 2`. `3 % 5 = 3` (since `3 < 5`, remainder is `3`). Total: `2 + 3 = 5`.",hint:"When dividend < divisor (both positive), dividend % divisor = dividend.",marks:2},{q:`4. Find the output of:
\`\`\`java
int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i == 2 || i == 4) continue;
    s += i * i;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `35`\n\n**Explanation:** Adds squares of `1, 3, 5`: `1² + 3² + 5² = 1 + 9 + 25 = 35`.",hint:"1 + 9 + 25.",marks:2},{q:"5. State whether `switch (finalVar)` works if `final int k = 10;` is used as `case k:` and explain why.",answer:"**Yes, it works!** Because `k` is declared `final` and initialized with a compile-time constant (`10`), the Java compiler treats `k` as a compile-time constant expression allowed in `case k:`.",hint:"final primitives initialized with literals are compile-time constants.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input an integer and check whether it is a **Duck Number** (contains at least one `0` digit anywhere in it, e.g., `4023` or `105` — note trailing/middle `0`s count, and treat `0` itself or negative inputs appropriately).",answer:`\`\`\`java
import java.util.Scanner;

public class DuckNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n;
        boolean hasZero = false;
        while (temp > 0) {
            if (temp % 10 == 0) {
                hasZero = true;
                break;
            }
            temp /= 10;
        }

        if (n > 0 && hasZero)
            System.out.println(n + " is a Duck Number.");
        else
            System.out.println(n + " is NOT a Duck Number.");
        sc.close();
    }
}
\`\`\``,hint:"Extract digits via % 10 and check for digit == 0.",marks:5},{q:"A digital parcel locker prices packages by volume `V` (in cubic cm) and priority flag (`'E'` Express, `'S'` Standard) using `switch` + `if-else`:\n- Standard (`'S'`): `V <= 1000` -> `Rs. 60`, else `Rs. 120`\n- Express (`'E'`): `V <= 1000` -> `Rs. 140`, else `Rs. 250`\nWrite a Java program to accept `V` and code `ch`, then display the total fee.",answer:`\`\`\`java
import java.util.Scanner;

public class ParcelLockerFee {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter volume (cubic cm): ");
        int v = sc.nextInt();
        System.out.print("Enter type (S for Standard, E for Express): ");
        char ch = Character.toUpperCase(sc.next().charAt(0));

        double fee;
        switch (ch) {
            case 'S':
                fee = (v <= 1000) ? 60.0 : 120.0;
                System.out.println("Standard Delivery Fee = Rs. " + fee);
                break;
            case 'E':
                fee = (v <= 1000) ? 140.0 : 250.0;
                System.out.println("Express Delivery Fee = Rs. " + fee);
                break;
            default:
                System.out.println("Invalid delivery code.");
        }
        sc.close();
    }
}
\`\`\``,hint:"Normalize char with Character.toUpperCase() or support both cases.",marks:5}]}],l={paperId:t,title:a,duration:i,totalMarks:s,prerequisites:r,instructions:o,sections:c};function w(){return n.jsx(e,{paperData:l,paperNumber:17,totalPapers:30})}export{w as default};
