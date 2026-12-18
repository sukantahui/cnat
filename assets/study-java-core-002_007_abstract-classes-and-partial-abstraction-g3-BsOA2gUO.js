import{j as t}from"./vendor-react-core-ChRuzK86.js";import{J as e}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 15: Real-World Modeling: BankAccount (Abstract & Concrete Methods)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
public class RealWorldBankAccountAbstractionDemo {\r
\r
    public abstract static class BankAccount {\r
        protected String accountNumber;\r
        protected String accountHolder;\r
        protected double balance;\r
\r
        public BankAccount(String accNum, String holder, double initialDeposit) {\r
            this.accountNumber = accNum;\r
            this.accountHolder = holder;\r
            this.balance = initialDeposit;\r
        }\r
\r
        // Shared Concrete Method: Balance Check\r
        public double getBalance() { return balance; }\r
\r
        // Shared Concrete Method: Transaction Logging\r
        public void logTransaction(String type, double amount) {\r
            System.out.printf("  [AUDIT LOG] Acc: %s | %s: ₹%.2f | New Balance: ₹%.2f\\n",\r
                    accountNumber, type, amount, balance);\r
        }\r
\r
        // ABSTRACT METHODS: Specialized banking logic\r
        public abstract void deposit(double amount);\r
        public abstract boolean withdraw(double amount);\r
    }\r
\r
    public static class SavingsAccount extends BankAccount {\r
        private static final double MIN_BALANCE = 1000.0;\r
\r
        public SavingsAccount(String accNum, String holder, double initialDeposit) {\r
            super(accNum, holder, initialDeposit);\r
        }\r
\r
        @Override\r
        public void deposit(double amount) {\r
            balance += amount;\r
            logTransaction("DEPOSIT", amount);\r
        }\r
\r
        @Override\r
        public boolean withdraw(double amount) {\r
            if (balance - amount >= MIN_BALANCE) {\r
                balance -= amount;\r
                logTransaction("WITHDRAWAL", amount);\r
                return true;\r
            } else {\r
                System.out.printf("  [REJECTED] Insufficient funds! Minimum balance of ₹%.2f must be maintained.\\n", MIN_BALANCE);\r
                return false;\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: REAL-WORLD BANK ACCOUNT ABSTRACTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BankAccount acc = new SavingsAccount("SB-BKP-10029", "Swadeep Paul", 5000.0);\r
        System.out.println(">>> Initial Balance: ₹" + acc.getBalance());\r
\r
        System.out.println("\\n>>> 1. Depositing ₹3000:");\r
        acc.deposit(3000.0);\r
\r
        System.out.println("\\n>>> 2. Withdrawing ₹6500 (Valid):");\r
        acc.withdraw(6500.0);\r
\r
        System.out.println("\\n>>> 3. Withdrawing ₹1000 (Violates min balance ₹1000):");\r
        acc.withdraw(1000.0);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 15: Real-World BankAccount Modeling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BANK ACCOUNT ARCHITECTURE:\r
   - Base Abstract Class: Holds balance, accountNumber, getBalance(), logTransaction().\r
   - Abstract Methods: deposit(), withdraw().\r
   - Subclasses (Savings, Current): Implement custom overdraft and minimum balance checks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"How does the BankAccount abstract hierarchy model partial abstraction in enterprise banking applications?",shortAnswer:"The abstract 'BankAccount' encapsulates common state (accountNumber, balance) and universal behavior (getBalance, logTransaction), while leaving variable business rules (deposit and withdraw logic with interest or overdraft checks) as abstract methods for Savings, Current, and FixedDeposit accounts.",explanation:"Provides high code reuse while enforcing strict domain-specific withdrawal invariants.",hint:"Universal logging/balance shared; custom withdrawal rules left abstract.",level:"Intermediate",codeExample:"// SavingsAccount vs CurrentAccount withdrawal rules"}];function c(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 15"}),t.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Financial Domain Modeling"})]}),t.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Real-World Modeling: ",t.jsx("code",{className:"text-emerald-400 font-mono",children:"BankAccount"})," Hierarchy"]}),t.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build a robust banking domain model combining shared balance auditing with specialized ",t.jsx("code",{className:"text-emerald-300 font-mono",children:"deposit()"})," and ",t.jsx("code",{className:"text-emerald-300 font-mono",children:"withdraw()"})," rules."]})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:o,title:"RealWorldBankAccountAbstractionDemo.java",highlightLines:[10,19,22,27,28,38,44]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"BankAccount Modeling FAQs",questions:i})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:s,title:"Module 002_007 Topic 15: BankAccount Abstraction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic15_bank_account_note.txt"})}),t.jsx(r,{note:"Notice how all accounts share the same balance logging logic, but SavingsAccount adds its own minimum balance check. That is clean, real-world OOP abstraction! — Sukanta Hui"})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_007: Abstract Classes & Partial Abstraction\r
 * Topic 16: Real-World Modeling: DataExporter Capstone (JSON, CSV, PDF)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.abstraction;\r
\r
import java.util.List;\r
\r
public class RealWorldDataExporterCapstoneDemo {\r
\r
    // Abstract Pipeline Base\r
    public abstract static class DataExporter {\r
        protected String destinationPath;\r
\r
        public DataExporter(String destination) {\r
            this.destinationPath = destination;\r
        }\r
\r
        // Abstract Step 1: Read raw records from source\r
        protected abstract List<String> readRawData();\r
\r
        // Abstract Step 2: Format records into specific dialect (JSON, CSV, PDF)\r
        protected abstract String formatData(List<String> rawData);\r
\r
        // Concrete Step 3: Common file I/O dispatcher\r
        public void exportToFile() {\r
            System.out.println("  [PIPELINE START] Exporting to: " + destinationPath);\r
            List<String> records = readRawData();\r
            String formattedPayload = formatData(records);\r
            System.out.println("  [FILE I/O] Writing payload to disk (" + formattedPayload.length() + " bytes)...");\r
            System.out.println("  [PREVIEW PAYLOAD]:\r
" + formattedPayload);\r
            System.out.println("  [PIPELINE COMPLETE] Export verified successfully!\r
");\r
        }\r
    }\r
\r
    // Concrete JSON Exporter\r
    public static class JsonDataExporter extends DataExporter {\r
        public JsonDataExporter(String destination) { super(destination); }\r
\r
        @Override\r
        protected List<String> readRawData() {\r
            return List.of("Swadeep Paul:Java:95", "Tuhina Das:React:92", "Debangshu Mukherjee:Cloud:88");\r
        }\r
\r
        @Override\r
        protected String formatData(List<String> rawData) {\r
            StringBuilder sb = new StringBuilder("  [\r
");\r
            for (String r : rawData) {\r
                String[] p = r.split(":");\r
                sb.append(String.format("    {"name": "%s", "track": "%s", "score": %s},\r
", p[0], p[1], p[2]));\r
            }\r
            sb.append("  ]");\r
            return sb.toString();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: DATA EXPORTER ABSTRACTION CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        DataExporter exporter = new JsonDataExporter("/opt/barrackpore/exports/trainees.json");\r
        exporter.exportToFile();\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" MODULE 002_007 ABSTRACT CLASSES & PARTIAL ABSTRACTION 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_007: Abstract Classes & Partial Abstraction\r
Topic 16: DataExporter Abstraction Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 002_007 SUMMARY:\r
   - Abstraction hides complexity and establishes blueprints.\r
   - Abstract classes cannot use 'new'; must be extended.\r
   - Abstract methods have no bodies; must be overridden.\r
   - Partial abstraction combines shared concrete logic with abstract contracts.\r
   - Cannot combine: 'abstract' with 'final', 'private', or 'static'.\r
   - Template Method pattern locks algorithm workflow in base class.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"How does the DataExporter pattern demonstrate the power of abstract classes over interfaces?",shortAnswer:"DataExporter encapsulates the file I/O writing mechanism and destination path state in the abstract base class ('exportToFile()'), while allowing subclasses to strictly focus on reading and formatting dialect-specific strings (JSON, CSV, XML).",explanation:"Interfaces cannot encapsulate instance state or provide private helper workflows as cleanly as abstract classes.",hint:"Encapsulates file destination state and execution pipeline in base class.",level:"Intermediate",codeExample:"// Complete DataExporter capstone in Topic 16"}];function u(){return t.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[t.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),t.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_007 · Topic 16"}),t.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone Pipeline"})]}),t.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Real-World Modeling: ",t.jsx("code",{className:"text-emerald-400 font-mono",children:"DataExporter"})," Pipeline Capstone"]}),t.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize all abstraction principles into an enterprise DataExporter pipeline: combining state encapsulation, template orchestration, and JSON formatting."})]}),t.jsxs("section",{className:"space-y-4",children:[t.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[t.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),t.jsx(e,{fileModule:l,title:"RealWorldDataExporterCapstoneDemo.java",highlightLines:[12,19,22,25,36,40]})]}),t.jsx("section",{className:"space-y-4",children:t.jsx(a,{title:"Data Exporter Capstone FAQs",questions:p})}),t.jsx("section",{className:"space-y-4",children:t.jsx(n,{content:d,title:"Module 002_007 Topic 16: Data Exporter Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_007_topic16_exporter_capstone_note.txt"})}),t.jsx(r,{note:"Congratulations on mastering Module 002_007! You now have a solid command of Abstract Classes, Partial Abstraction, and the Template Method pattern in Java! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"}));export{h as T,g as a};
