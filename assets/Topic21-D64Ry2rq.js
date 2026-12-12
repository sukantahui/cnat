import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-22",s="ICSE Class IX Test Paper 22 — Pre-Term Revision II: Type Compatibility, Hotel Slabs & Dudeney Number",i="45 Minutes",a=25,r="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. Which assignment causes a compile error?\n(a) `double d = 10;`\n(b) `int i = 'A';`\n(c) `char c = 'A' + 1;`\n(d) `byte b = 200;`",answer:"**Correct Answer: (d) `byte b = 200;`**\n\n**Explanation:** `200` exceeds `byte` maximum (`127`). Note `'A' + 1` is a constant `66`, which fits cleanly into `char`.",hint:"Signed byte upper limit is 127.",marks:1},{q:"2. What is the value of `int r = (5 > 2) ? (4 > 9 ? 1 : 2) : 3;`?\n(a) `1`\n(b) `2`\n(c) `3`\n(d) Compile error",answer:"**Correct Answer: (b) `2`**\n\n**Explanation:** `5 > 2` is true -> evaluates inner `(4 > 9 ? 1 : 2)` -> `4 > 9` is false -> returns `2`.",hint:"Follow the true outer branch into the false inner branch.",marks:1},{q:"3. Which Java condition accurately tests if `char ch` is a digit character?\n(a) `ch >= 0 && ch <= 9`\n(b) `ch >= '0' && ch <= '9'`\n(c) `ch == '0' || ch == '9'`\n(d) `ch <= '0' || ch >= '9'`",answer:"**Correct Answer: (b) `ch >= '0' && ch <= '9'`**\n\n**Explanation:** Character literals `'0'` through `'9'` have consecutive ASCII codes `48..57`, so `ch >= '0' && ch <= '9'` checks for digit characters accurately.",hint:"Compare with quoted char literals '0' and '9'.",marks:1},{q:"4. What is printed by `int x = 1; do { System.out.print(x++); } while (x < 1);`?\n(a) Nothing\n(b) `1`\n(c) `2`\n(d) `12`",answer:"**Correct Answer: (b) `1`**\n\n**Explanation:** Prints `1`, increments `x` to `2`, checks `2 < 1` (`false`), exits.",hint:"Exit-controlled loop runs once.",marks:1},{q:"5. Which data type is returned by relational operators (`<`, `>`, `==`, `!=`)?\n(a) `int`\n(b) `boolean`\n(c) `byte`\n(d) `char`",answer:"**Correct Answer: (b) `boolean`**\n\n**Explanation:** All relational comparisons yield either `true` or `false`.",hint:"Logical result type.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:"1. Predict the output:\n```java\nint a = 10, b = 3;\nSystem.out.println(a / b * 1.0);\nSystem.out.println((double) a / b);\n```",answer:"**Output:**\n`3.0`\n`3.3333333333333335`\n\n**Explanation:** `10 / 3` runs as integer division (`3`), then `* 1.0` converts `3` to `3.0`. Casting `a` first forces true floating-point division.",hint:"Order of int division vs promotion to double.",marks:2},{q:'2. Rewrite the `for` loop using `while`:\n```java\nfor (int x = 50; x > 0; x /= 2) {\n    System.out.print(x + " ");\n}\n```',answer:'```java\nint x = 50;\nwhile (x > 0) {\n    System.out.print(x + " ");\n    x /= 2;\n}\n```',hint:"Prints 50 25 12 6 3 1 .",marks:2},{q:`3. Trace the output:
\`\`\`java
int s = 0;
for (int i = 1; i <= 5; i++) {
    if (i == 4) break;
    s += i * 2;
}
System.out.println(s);
\`\`\``,answer:"**Output:** `12`\n\n**Dry Run:** `i=1 -> s=2`; `i=2 -> s=6`; `i=3 -> s=12`; `i=4 -> break`.",hint:"2 + 4 + 6.",marks:2},{q:'4. Find the error in:\n```java\nint x = 10;\nif (x > 5 && < 15) {\n    System.out.println("In Range");\n}\n```',answer:"**Error:** Missing left operand after `&&` (`&& < 15` is invalid syntax).\n**Fix:** Write full condition on each side: `if (x > 5 && x < 15)`.",hint:"Cannot omit variable after && in Java.",marks:2},{q:"5. What is a **sentinel-controlled loop**? Give a one-line example scenario.",answer:"**Definition:** A loop (`while` or `do-while`) that repeats until a special termination value (sentinel), such as `-1` or `0`, is entered by the user (e.g., summing exam marks until `-1` is typed).",hint:"Special stop value ends unknown number of inputs.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"A hotel charges room rent by stay duration `days` and room type (`'D'` Deluxe @ `Rs. 2500/day`, `'S'` Standard @ `Rs. 1500/day`):\n- If `days <= 3`: `0%` discount\n- If `4 <= days <= 7`: `10%` discount\n- If `days > 7`: `20%` discount\nWrite a Java program to input room code and stay days, and display gross bill, discount, and net bill.",answer:`\`\`\`java
import java.util.Scanner;

public class HotelTariff {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter room type (D=Deluxe, S=Standard): ");
        char r = Character.toUpperCase(sc.next().charAt(0));
        System.out.print("Enter number of days: ");
        int days = sc.nextInt();

        if (days <= 0) {
            System.out.println("Invalid stay duration.");
            sc.close();
            return;
        }

        double rate;
        switch (r) {
            case 'D': rate = 2500.0; break;
            case 'S': rate = 1500.0; break;
            default:
                System.out.println("Invalid room type.");
                sc.close();
                return;
        }

        double gross = days * rate;
        double discRate = (days > 7) ? 0.20 : (days >= 4) ? 0.10 : 0.0;
        double discount = gross * discRate;
        double net = gross - discount;

        System.out.println("Gross Rent = Rs. " + gross);
        System.out.println("Discount = Rs. " + discount);
        System.out.println("Net Payable = Rs. " + net);
        sc.close();
    }
}
\`\`\``,hint:"Determine base daily rate via switch, then discount slab by days.",marks:5},{q:"Write a Java program to input a positive integer `n` and check whether it is a **Dudeney Number** (cube of the sum of its digits equals `n`, e.g., `512`: sum `5 + 1 + 2 = 8`, `8³ = 512`).",answer:`\`\`\`java
import java.util.Scanner;

public class DudeneyNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0;
        while (temp > 0) {
            sum += temp % 10;
            temp /= 10;
        }

        if (n > 0 && (long) sum * sum * sum == n)
            System.out.println(n + " is a Dudeney Number.");
        else
            System.out.println(n + " is NOT a Dudeney Number.");
        sc.close();
    }
}
\`\`\``,hint:"Sum the digits, then verify sum^3 == n.",marks:5}]}],l={paperId:e,title:s,duration:i,totalMarks:a,prerequisites:r,instructions:o,sections:c};function y(){return n.jsx(t,{paperData:l,paperNumber:22,totalPapers:30})}export{y as default};
