import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 5: Why Create Custom Exceptions: Domain Clarity & Semantic Business Signaling\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class WhyCustomExceptionsAreEssentialDemo {\r
\r
    // ANTI-PATTERN: Generic RuntimeException with ambiguous message:\r
    public static void withdrawGeneric(double amount) {\r
        if (amount > 10000) {\r
            throw new RuntimeException("Error: Limit exceeded!"); // Vague! Callers cannot catch this specifically!\r
        }\r
    }\r
\r
    // BEST PRACTICE: Semantic Custom Domain Exception:\r
    public static class DailyWithdrawalLimitExceededException extends RuntimeException {\r
        private final double requestedAmount;\r
        private final double maxDailyLimit;\r
\r
        public DailyWithdrawalLimitExceededException(double requested, double limit) {\r
            super("Requested " + requested + " INR exceeds daily threshold of " + limit + " INR");\r
            this.requestedAmount = requested;\r
            this.maxDailyLimit = limit;\r
        }\r
\r
        public double getRequestedAmount() { return requestedAmount; }\r
        public double getMaxDailyLimit() { return maxDailyLimit; }\r
    }\r
\r
    public static void withdrawDomain(double amount) {\r
        if (amount > 10000) {\r
            throw new DailyWithdrawalLimitExceededException(amount, 10000);\r
        }\r
        System.out.println("  [SUCCESS] Withdrawn: " + amount + " INR");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: WHY CUSTOM EXCEPTIONS MATTER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The 3 Primary Benefits of Custom Exceptions:");\r
        System.out.println("  1. Semantic Clarity: The class name itself ('DailyWithdrawalLimitExceeded') explains the business failure.");\r
        System.out.println("  2. Targeted Catching: Callers can catch this specific error without catching all generic RuntimeExceptions.");\r
        System.out.println("  3. Domain Metadata: Carries structured fields (requested amount, limit, transaction ID) for automated recovery.");\r
\r
        System.out.println("\\n>>> 2. Catching and Inspecting Custom Exception:");\r
        try {\r
            withdrawDomain(25000);\r
        } catch (DailyWithdrawalLimitExceededException e) {\r
            System.out.println("  [BUSINESS REACTION] " + e.getMessage());\r
            System.out.println("  [AUDIT] Max Limit: " + e.getMaxDailyLimit() + " INR | Requested: " + e.getRequestedAmount() + " INR");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 5: Why Custom Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BENEFITS OF CUSTOM EXCEPTIONS:\r
   - Self-documenting class names.\r
   - Enables targeted catch blocks.\r
   - Carries structured metadata fields (IDs, limits, timestamps).\r
   - Separates technical JVM crashes from business rules.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What are the core reasons to create custom user-defined exceptions instead of using generic RuntimeException in enterprise Java?",shortAnswer:"1. Semantic domain signaling: Class names (like 'UserNotFoundException') immediately clarify business intent. 2. Granular error routing: Allows callers to catch specific business failures independently. 3. Rich domain metadata: Custom exceptions can store structured attributes (like account numbers, timestamps, and error codes) for automated audits.",explanation:"Fundamental to building domain-driven microservice architectures.",hint:"Semantic clarity, granular catch blocks, and rich domain metadata fields.",level:"Beginner",codeExample:"public class InsufficientFundsException extends Exception { ... }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Domain Modeling"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Create Custom Exceptions? Domain Clarity & Semantic Business Signaling"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Elevate enterprise software quality: moving away from generic runtime exceptions to expressive domain models carrying rich recovery metadata."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"WhyCustomExceptionsAreEssentialDemo.java",highlightLines:[7,10,15,16,17,20,21,28,29,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom Exceptions FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 004_003 Topic 5: Why Custom Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic5_why_custom_exceptions_note.txt"})}),e.jsx(s,{note:"If you throw generic RuntimeException('Error'), nobody knows what went wrong! When you throw 'StudentNotFoundException', the meaning is instantly crystal clear to every developer on the team! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 6: Creating Custom Unchecked Exceptions: Extending java.lang.RuntimeException\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
// Custom Unchecked Exception (Extends RuntimeException):\r
public class InvalidSessionTokenException extends RuntimeException {\r
\r
    public InvalidSessionTokenException(String message) {\r
        super(message);\r
    }\r
\r
    public InvalidSessionTokenException(String message, Throwable cause) {\r
        super(message, cause);\r
    }\r
}\r
\r
class SessionValidatorDemo {\r
\r
    public static void authenticateTraineeSession(String token) {\r
        // No 'throws' declaration needed in signature because it is UNCHECKED!\r
        if (token == null || !token.startsWith("CODER_ACCOTAX_")) {\r
            throw new InvalidSessionTokenException("Session token is invalid or expired! Token: " + token);\r
        }\r
        System.out.println("  [AUTHENTICATED] Session verified for token: " + token);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: CUSTOM UNCHECKED EXCEPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Successful Authentication:");\r
        authenticateTraineeSession("CODER_ACCOTAX_98765_BARRACKPORE");\r
\r
        System.out.println("\\n>>> 2. Handling Custom Unchecked Exception:");\r
        try {\r
            authenticateTraineeSession("INVALID_TOKEN_XYZ");\r
        } catch (InvalidSessionTokenException e) {\r
            System.out.println("  [CAUGHT UNCHECKED] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 6: Custom Unchecked Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CUSTOM UNCHECKED SYNTAX:\r
   - 'public class MyException extends RuntimeException'\r
   - Pass message to 'super(message)'.\r
   - No 'throws' declaration needed in method header.\r
   - Clean, lightweight, preferred in modern frameworks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How do you create a custom Unchecked Exception in Java and what are its signature requirements?",shortAnswer:"Create a class that extends 'java.lang.RuntimeException'. Because it is unchecked, methods that throw it are NOT required to declare 'throws' in their signatures, and callers are NOT forced by the compiler to wrap calls in try-catch blocks.",explanation:"Dominant exception pattern in modern Spring Boot and Microservice development.",hint:"Extend RuntimeException; no throws signature is required.",level:"Beginner",codeExample:"public class TokenExpiredException extends RuntimeException { public TokenExpiredException(String msg){super(msg);} }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Unchecked Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Custom Unchecked Exceptions: Extending ",e.jsx("code",{className:"text-rose-400 font-mono",children:"RuntimeException"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build modern lightweight exception architectures: inheriting from ",e.jsx("code",{className:"text-rose-300 font-mono",children:"RuntimeException"})," to avoid method signature clutter and enable global handling."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"InvalidSessionTokenException.java",highlightLines:[7,9,10,13,14,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom Unchecked FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_003 Topic 6: Custom Unchecked Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic6_custom_unchecked_exceptions_note.txt"})}),e.jsx(s,{note:"When designing REST APIs, make your custom business exceptions extend RuntimeException! That way they bubble straight up to your @ExceptionHandler without littering every single method signature! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 7: Creating Custom Checked Exceptions: Extending java.lang.Exception\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
// Custom CHECKED Exception (Extends java.lang.Exception):\r
public class GSTINValidationException extends Exception {\r
\r
    private final String invalidGstin;\r
\r
    public GSTINValidationException(String message, String gstin) {\r
        super(message);\r
        this.invalidGstin = gstin;\r
    }\r
\r
    public String getInvalidGstin() { return invalidGstin; }\r
}\r
\r
class GstBillingSystemDemo {\r
\r
    // Checked exception MUST be declared in 'throws' signature:\r
    public static void generateAccoTaxInvoice(String gstin, double invoiceAmount)\r
            throws GSTINValidationException {\r
\r
        if (gstin == null || gstin.length() != 15) {\r
            throw new GSTINValidationException("Indian GSTIN must be exactly 15 alphanumeric characters!", gstin);\r
        }\r
\r
        System.out.printf("  [INVOICE CREATED] GSTIN: %s | Amount: %.2f INR%n", gstin, invoiceAmount);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CUSTOM CHECKED EXCEPTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Valid GST Invoice Generation:");\r
        try {\r
            generateAccoTaxInvoice("19AAAAA0000A1Z5", 45000.0);\r
        } catch (GSTINValidationException e) {\r
            System.out.println("  [ERROR] " + e.getMessage());\r
        }\r
\r
        System.out.println("\\n>>> 2. Triggering Custom Checked Exception (Caller MUST handle):");\r
        try {\r
            generateAccoTaxInvoice("INVALID_GST", 12000.0);\r
        } catch (GSTINValidationException e) {\r
            System.out.println("  [CHECKED EXCEPTION CAUGHT] " + e.getMessage());\r
            System.out.println("  [CORRECTION AUDIT] Rejected GSTIN: " + e.getInvalidGstin());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 7: Custom Checked Exceptions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CUSTOM CHECKED SYNTAX:\r
   - 'public class MyCheckedException extends Exception'\r
   - Compiler enforces 'catch or specify'.\r
   - Mandatory 'throws' in throwing method signatures.\r
   - Used when the caller CAN and MUST take corrective recovery action.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How do you create a custom Checked Exception in Java and what compiler requirements does it enforce?",shortAnswer:"Create a class that directly extends 'java.lang.Exception' (or any checked subclass). Any method that throws this exception MUST declare it in its 'throws' signature clause, and all callers are strictly forced by the compiler to handle it with 'try-catch' or propagate it with 'throws'.",explanation:"Forces callers to acknowledge and handle recoverable business conditions.",hint:"Extend Exception; compiler enforces catch-or-specify mandate.",level:"Beginner",codeExample:"public class CustomCheckedEx extends Exception { public CustomCheckedEx(String m){super(m);} }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Checked Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Custom Checked Exceptions: Extending ",e.jsx("code",{className:"text-amber-400 font-mono",children:"java.lang.Exception"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Enforce critical business validation: creating custom checked exceptions that compel calling services to verify tax compliance and correct invalid GST numbers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"GSTINValidationException.java",highlightLines:[7,9,11,12,13,20,21,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Custom Checked FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 004_003 Topic 7: Custom Checked Exceptions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic7_custom_checked_exceptions_note.txt"})}),e.jsx(s,{note:"If a user enters an invalid GST number, our AccoTax accounting engine throws GSTINValidationException (Checked) so the UI form is forced to highlight the input field and prompt the user to re-enter it! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 8: Rich Domain Metadata in Custom Exceptions: ErrorCodes, Timestamps & Audit IDs\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.time.Instant;\r
\r
public class CustomExceptionDomainMetadataDemo {\r
\r
    public static class PaymentProcessingException extends RuntimeException {\r
        private final String errorCode;\r
        private final String transactionId;\r
        private final String studentId;\r
        private final Instant errorTimestamp;\r
\r
        public PaymentProcessingException(String errorCode, String txId, String studentId, String message) {\r
            super(message);\r
            this.errorCode = errorCode;\r
            this.transactionId = txId;\r
            this.studentId = studentId;\r
            this.errorTimestamp = Instant.now();\r
        }\r
\r
        public String getErrorCode() { return errorCode; }\r
        public String getTransactionId() { return transactionId; }\r
        public String getStudentId() { return studentId; }\r
        public Instant getErrorTimestamp() { return errorTimestamp; }\r
    }\r
\r
    public static void executePayment(String studentId, String txId, double amount) {\r
        if (amount <= 0) {\r
            throw new PaymentProcessingException(\r
                    "PAY_ERR_4001",\r
                    txId,\r
                    studentId,\r
                    "Invalid payment amount: " + amount + " INR"\r
            );\r
        }\r
        System.out.println("  [SUCCESS] Payment processed: " + amount + " INR");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: RICH EXCEPTION METADATA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        try {\r
            executePayment("STU_BP_9021", "TX_NHT_55442", -500.0);\r
        } catch (PaymentProcessingException ex) {\r
            System.out.println(">>> 1. Intercepted Enterprise Exception Object:");\r
            System.out.println("  Exception Message : " + ex.getMessage());\r
            System.out.println("  Error Code        : " + ex.getErrorCode());\r
            System.out.println("  Transaction ID    : " + ex.getTransactionId());\r
            System.out.println("  Student ID        : " + ex.getStudentId());\r
            System.out.println("  Timestamp (UTC)   : " + ex.getErrorTimestamp());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 8: Exception Domain Metadata\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METADATA ATTRIBUTES:\r
   - Final fields in exception class.\r
   - Initialized in constructor.\r
   - Includes: 'errorCode', 'transactionId', 'userId', 'timestamp'.\r
   - Exposed via getters for audit loggers and JSON error responses.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why is attaching structured metadata fields (errorCode, transactionId, timestamp) to custom exceptions essential in modern enterprise microservices?",shortAnswer:"Because structured metadata transforms raw error strings into machine-parseable audit records. It allows centralized API gateways and logging frameworks (e.g. ELK, Datadog) to extract error codes, correlate distributed transaction IDs, and generate standardized JSON error responses (RFC 7807 Problem Details) automatically.",explanation:"Standard practice in REST APIs and financial transactions.",hint:"Enables machine-parseable logging, distributed transaction tracing, and standardized JSON error payloads.",level:"Intermediate",codeExample:"public class ApiException extends RuntimeException { private final int status; private final String code; }"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Enterprise Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Adding Domain Metadata to Custom Exceptions (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"errorCode"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"transactionId"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Architect production-ready exceptions: enriching error objects with machine-parseable error codes, UTC timestamps, and correlation IDs for distributed tracing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"CustomExceptionDomainMetadataDemo.java",highlightLines:[7,10,11,12,13,16,17,18,19,20,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exception Metadata FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 004_003 Topic 8: Exception Domain Metadata",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic8_exception_metadata_note.txt"})}),e.jsx(s,{note:"In enterprise systems, loggers shouldn't just print 'Error!'. By attaching an errorCode ('ERR_GST_404') and transactionId, your support team in Barrackpore can locate the exact failing database query in 5 seconds! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_003: Throw, Throws & Custom Exceptions\r
 * Topic 9: Implementing the 4 Standard Custom Exception Constructors (Best Practice)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class StandardExceptionConstructorsSuiteDemo {\r
\r
    // GOLD STANDARD: Providing all 4 canonical constructors:\r
    public static class CourseEnrollmentException extends Exception {\r
\r
        // 1. Default no-arg constructor:\r
        public CourseEnrollmentException() {\r
            super();\r
        }\r
\r
        // 2. Message-only constructor:\r
        public CourseEnrollmentException(String message) {\r
            super(message);\r
        }\r
\r
        // 3. Cause-only constructor (Exception Chaining):\r
        public CourseEnrollmentException(Throwable cause) {\r
            super(cause);\r
        }\r
\r
        // 4. Message + Cause constructor (Most powerful):\r
        public CourseEnrollmentException(String message, Throwable cause) {\r
            super(message, cause);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: 4 CANONICAL EXCEPTION CONSTRUCTORS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating Exception with Message only:");\r
        CourseEnrollmentException ex1 = new CourseEnrollmentException("Barrackpore Batch full!");\r
        System.out.println("  ex1: " + ex1.getMessage());\r
\r
        System.out.println("\\n>>> 2. Creating Chained Exception with Message + Underlying Cause:");\r
        IllegalArgumentException underlyingRoot = new IllegalArgumentException("Invalid Student ID format");\r
        CourseEnrollmentException ex2 = new CourseEnrollmentException("Failed to register trainee", underlyingRoot);\r
        System.out.println("  ex2 Message: " + ex2.getMessage());\r
        System.out.println("  ex2 Cause  : " + ex2.getCause());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_003: Throw, Throws & Custom Exceptions\r
Topic 9: 4 Canonical Exception Constructors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 CONSTRUCTORS:\r
   - 'public MyEx()'\r
   - 'public MyEx(String message)'\r
   - 'public MyEx(Throwable cause)'\r
   - 'public MyEx(String message, Throwable cause)'\r
   - Always forward arguments to 'super(...)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"What are the 4 canonical constructors that every production custom exception class should implement?",shortAnswer:"1. No-arg constructor: 'public MyException() { super(); }' 2. Message constructor: 'public MyException(String msg) { super(msg); }' 3. Cause constructor: 'public MyException(Throwable cause) { super(cause); }' 4. Message + Cause constructor: 'public MyException(String msg, Throwable cause) { super(msg, cause); }'",explanation:"Conforms to standard Java idioms and enables seamless exception chaining.",hint:"No-arg, String message, Throwable cause, and String message + Throwable cause.",level:"Intermediate",codeExample:"public MyEx(String m, Throwable c) { super(m, c); }"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Canonical Idioms"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Implementing the 4 Standard Custom Exception Constructors"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Follow Java API best practices: implementing the 4 standard constructors (no-arg, message, cause, and message + cause) for robust exception chaining."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"StandardExceptionConstructorsSuiteDemo.java",highlightLines:[7,10,11,15,16,20,21,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Exception Constructors FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 004_003 Topic 9: 4 Canonical Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_003_topic9_canonical_constructors_note.txt"})}),e.jsx(s,{note:"Whenever you create a custom exception class in IntelliJ or Eclipse, always generate all 4 constructors! That way your fellow developers can throw it with a message, with a root cause, or both! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{v as T,A as a,j as b,R as c,M as d};
