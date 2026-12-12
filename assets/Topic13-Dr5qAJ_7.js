import{j as n}from"./vendor-react-core-B-R9HE-Z.js";import{Q as t}from"./QuestionPaperView-BUKArMVY.js";import"./JavaQuestionPaperTemplate-BAQhYTOT.js";import"./JavaCodeBlock-BuQNaiJK.js";import"./vendor-prism-DAn--oov.js";const e="ICSE-IX-UTL-14",i="ICSE Class IX Test Paper 14 — Character Arithmetic, Speed Fines, Vending switch & Niven Number",s="45 Minutes",r=25,a="Values & Data Types, Operators, Scanner Input, if-else, switch-case, for / while / do-while loops",o=["All questions are compulsory (Total Marks: 25).","Section A Part I carries 5 marks (5 × 1), Section A Part II carries 10 marks (5 × 2), and Section B carries 10 marks (2 × 5).","Show clear dry-run / working for output questions.","Write complete Java programs in Section B with meaningful variable names and comments."],c=[{section:"A (Part I)",type:"Multiple Choice Questions [Compulsory]",marksPerQuestion:1,totalQuestions:5,description:"Select the correct option for each question.",questions:[{q:"1. What is the ASCII value of digit character `'0'`?\n(a) `0`\n(b) `32`\n(c) `48`\n(d) `65`",answer:"**Correct Answer: (c) `48`**\n\n**Explanation:** Character `'0'` has ASCII value `48`, up to `'9'` at `57`.",hint:"Between 45 and 50.",marks:1},{q:"2. What will `System.out.println('0' + '1');` display?\n(a) `01`\n(b) `1`\n(c) `97`\n(d) `49`",answer:"**Correct Answer: (c) `97`**\n\n**Explanation:** Adding two `char` literals promotes them to `int`: `48 + 49 = 97`!",hint:"ASCII('0')=48, ASCII('1')=49.",marks:1},{q:"3. Which statement properly terminates a `switch` case?\n(a) `continue;`\n(b) `break;`\n(c) `end;`\n(d) `stop;`",answer:"**Correct Answer: (b) `break;`**\n\n**Explanation:** `break;` leaves the `switch` block cleanly.",hint:"Standard Java jump keyword.",marks:1},{q:"4. What is the result of `int x = (int)(7.8 / 2);`?\n(a) `3.9`\n(b) `3`\n(c) `4`\n(d) `3.5`",answer:"**Correct Answer: (b) `3`**\n\n**Explanation:** `7.8 / 2 = 3.9`, then `(int)` truncates `.9`, leaving `3`.",hint:"Truncation discards decimal digits.",marks:1},{q:'5. How many times does the inner `println` execute?\n```java\nfor (int i = 1; i <= 5; i += 2)\n    for (int j = 1; j <= i; j++)\n        System.out.println("*");\n``` \n(a) `6`\n(b) `9`\n(c) `15`\n(d) `5`',answer:"**Correct Answer: (b) `9`**\n\n**Explanation:** `i = 1` prints `1` time; `i = 3` prints `3` times; `i = 5` prints `5` times. `1 + 3 + 5 = 9`.",hint:"1 + 3 + 5.",marks:1}]},{section:"A (Part II)",type:"Output Tracing, Conversion & Short Questions [Compulsory]",marksPerQuestion:2,totalQuestions:5,description:"Answer briefly with clear Java expressions or dry-run steps.",questions:[{q:`1. Predict the output:
\`\`\`java
char ch = 'C';
System.out.print((char)(ch + 2) + " ");
System.out.print(ch + 2);
\`\`\``,answer:"**Output:** `E 69`\n\n**Explanation:** `'C'` is `67`. `67 + 2 = 69`. First print casts to `char` (`'E'`); second prints integer `69`.",hint:"First has (char) cast, second does not.",marks:2},{q:"2. Convert the `switch` block into an `if-else-if` ladder:\n```java\nswitch (tier) {\n    case 1: discount = 20; break;\n    case 2: case 3: discount = 10; break;\n    default: discount = 5;\n}\n```",answer:`\`\`\`java
if (tier == 1)
    discount = 20;
else if (tier == 2 || tier == 3)
    discount = 10;
else
    discount = 5;
\`\`\``,hint:"Group case 2 and 3 with ||.",marks:2},{q:`3. Trace the output:
\`\`\`java
int x = 1, sum = 0;
while (x <= 8) {
    sum += x;
    x *= 2;
}
System.out.println(sum);
\`\`\``,answer:"**Output:** `15`\n\n**Dry Run:** `x` visits `1, 2, 4, 8`. `sum = 1 + 2 + 4 + 8 = 15`.",hint:"Powers of 2 up to 8.",marks:2},{q:'4. Find the output:\n```java\nint n = 23;\nString msg = (n % 2 == 0) ? ((n > 20) ? "BigEven" : "SmallEven") : ((n > 20) ? "BigOdd" : "SmallOdd");\nSystem.out.println(msg);\n```',answer:'**Output:** `BigOdd`\n\n**Explanation:** `23 % 2 == 0` is false (goes to odd side); `23 > 20` is true -> `"BigOdd"`.',hint:"Check parity first, then > 20.",marks:2},{q:"5. State two differences between `for` and `while` loops (when to prefer each).",answer:"**1. `for` loop:** Preferred when the exact number of iterations is **known beforehand** (keeps initialization, condition, and update together).\n**2. `while` loop:** Preferred when the loop stops based on a **dynamic condition** (sentinel input, digit extraction until `n == 0`) whose iteration count isn't fixed upfront.",hint:"Fixed count vs condition/sentinel driven.",marks:2}]},{section:"B",type:"Java Programming Problems [Attempt All]",marksPerQuestion:5,totalQuestions:2,description:"Write complete compilable Java programs (BlueJ / Scanner style).",questions:[{q:"Write a Java program to input a positive integer `n` and check whether it is a **Niven (Harshad) Number** (a number divisible by the sum of its digits, e.g., `18` -> `1 + 8 = 9`, `18 % 9 == 0`).",answer:`\`\`\`java
import java.util.Scanner;

public class NivenNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, digitSum = 0;
        while (temp > 0) {
            digitSum += temp % 10;
            temp /= 10;
        }

        if (n > 0 && digitSum > 0 && n % digitSum == 0)
            System.out.println(n + " is a Niven (Harshad) Number.");
        else
            System.out.println(n + " is NOT a Niven Number.");
        sc.close();
    }
}
\`\`\``,hint:"Compute digitSum first, then test n % digitSum == 0.",marks:5},{q:"Write a Java program using a `for` loop to input `n` and display the sum of the series:\n`S = 1/2 + 2/3 + 3/4 + ... + n/(n + 1)`.",answer:`\`\`\`java
import java.util.Scanner;

public class FractionSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of n: ");
        int n = sc.nextInt();

        double sum = 0.0;
        for (int i = 1; i <= n; i++) {
            sum += (double) i / (i + 1);
        }

        System.out.println("Sum = " + sum);
        sc.close();
    }
}
\`\`\``,hint:"Cast i to (double) before dividing by (i + 1).",marks:5}]}],u={paperId:e,title:i,duration:s,totalMarks:r,prerequisites:a,instructions:o,sections:c};function w(){return n.jsx(t,{paperData:u,paperNumber:14,totalPapers:30})}export{w as default};
