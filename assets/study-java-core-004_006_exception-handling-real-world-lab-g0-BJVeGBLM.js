import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 004_006: Exception Handling Real-World Lab\r
 * Topic 0: Comprehensive Review of Segment 4: Throwable, Checked/Unchecked, ARM & Chaining\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
public class Segment4ExceptionGrandReviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: SEGMENT 4 GRAND ARCHITECTURAL REVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 6 PILLARS OF SEGMENT 4 EXCEPTION ARCHITECTURE:");\r
        System.out.println("  1. THROWABLE HIERARCHY : Error (Unrecoverable JVM faults) vs Exception (Recoverable).");\r
        System.out.println("  2. CHECKED vs UNCHECKED: Compile-time 'Catch or Specify' vs RuntimeException logic bugs.");\r
        System.out.println("  3. FLOW CONTROL        : Guaranteed 'finally' execution, return intercepts, nested delegation.");\r
        System.out.println("  4. CUSTOM DOMAIN TYPES : Extending Exception/RuntimeException with rich metadata & 4 constructors.");\r
        System.out.println("  5. TRY-WITH-RESOURCES  : AutoCloseable contract, LIFO teardown, and Suppressed Exceptions.");\r
        System.out.println("  6. PROPAGATION & CHAIN : Preserving root causes via 'initCause()' / constructor chaining.");\r
\r
        System.out.println("\\n>>> CLASSROOM BENCHMARK: Swadeep Paul, Tuhina Das, Abhronila Das, Debangshu Mukherjee");\r
        System.out.println(">>> Segment 4 provides the structural foundation for building bulletproof enterprise microservices!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_006: Exception Handling Real-World Lab\r
Topic 0: Segment 4 Grand Review\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SEGMENT 4 MASTERY MAP:\r
   - Module 1: Throwable Hierarchy & Checked vs Unchecked.\r
   - Module 2: Try, Catch, Finally & Flow Control.\r
   - Module 3: Throw, Throws & Custom Domain Exceptions.\r
   - Module 4: Try-with-Resources & AutoCloseable.\r
   - Module 5: Propagation, Chaining & Best Practices.\r
   - Module 6: Real-World Lab & Hands-On Engineering.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Summarize the core architectural components of Java Exception Handling covered across Segment 4.",shortAnswer:"1. The Throwable hierarchy (Error vs Exception). 2. Checked vs Unchecked exceptions. 3. Robust try-catch-finally flow control. 4. Semantic custom domain exceptions with metadata. 5. Automatic Resource Management (ARM) with AutoCloseable and suppressed exceptions. 6. Exception chaining and clean 3-tier enterprise error propagation.",explanation:"The complete toolkit required to build production-grade fault-tolerant Java systems.",hint:"Throwable tree, Checked vs Unchecked, ARM, Custom exceptions, and Chaining.",level:"Intermediate",codeExample:"try (var r = open()) { r.work(); } catch (DomainEx e) { log.error(e); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Segment 4 Grand Review"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Review of Segment 4: Throwable Hierarchy, Try-Catch-Finally, ARM & Chaining"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Consolidate exception handling mastery: synthesizing the 6 core pillars of robust application design before undertaking real-world lab implementations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"Segment4ExceptionGrandReviewDemo.java",highlightLines:[7,13,14,15,16,17,18]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Segment 4 Review FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 004_006 Topic 0: Segment 4 Grand Review",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_006_topic0_segment4_review_note.txt"})}),e.jsx(a,{note:"Welcome to the final capstone lab of Segment 4! In this lab, we will assemble all the pieces—custom exceptions, ARM, unified REST error models, and retry engines—into real enterprise code! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 004_006: Exception Handling Real-World Lab\r
 * Topic 1: Designing a Unified Enterprise API Error Response Model (RFC 7807 Pattern)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.time.Instant;\r
import java.util.Collections;\r
import java.util.HashMap;\r
import java.util.Map;\r
\r
// Immutable Enterprise REST Error Payload DTO conforming to RFC 7807 Problem Details:\r
public class ApiErrorResponse {\r
    private final Instant timestamp;\r
    private final int status;\r
    private final String errorCode;\r
    private final String message;\r
    private final String path;\r
    private final Map<String, String> fieldErrors;\r
\r
    public ApiErrorResponse(int status, String errorCode, String message, String path, Map<String, String> fieldErrors) {\r
        this.timestamp = Instant.now();\r
        this.status = status;\r
        this.errorCode = errorCode;\r
        this.message = message;\r
        this.path = path;\r
        this.fieldErrors = fieldErrors != null ? Collections.unmodifiableMap(new HashMap<>(fieldErrors)) : Collections.emptyMap();\r
    }\r
\r
    public Instant getTimestamp() { return timestamp; }\r
    public int getStatus() { return status; }\r
    public String getErrorCode() { return errorCode; }\r
    public String getMessage() { return message; }\r
    public String getPath() { return path; }\r
    public Map<String, String> getFieldErrors() { return fieldErrors; }\r
\r
    public void printJsonPayload() {\r
        System.out.println("  {");\r
        System.out.println("    "timestamp": "" + timestamp + "",");\r
        System.out.println("    "status": " + status + ",");\r
        System.out.println("    "errorCode": "" + errorCode + "",");\r
        System.out.println("    "message": "" + message + "",");\r
        System.out.println("    "path": "" + path + "",");\r
        System.out.println("    "fieldErrors": " + fieldErrors);\r
        System.out.println("  }");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: UNIFIED API ERROR RESPONSE MODEL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Map<String, String> validationErrors = new HashMap<>();\r
        validationErrors.put("studentName", "Student name cannot be blank");\r
        validationErrors.put("admissionFee", "Deposit fee must be >= 5000 INR");\r
\r
        ApiErrorResponse error = new ApiErrorResponse(\r
                400,\r
                "ERR_VALIDATION_FAILED",\r
                "Admission payload contained 2 invalid fields",\r
                "/api/v1/students/admissions",\r
                validationErrors\r
        );\r
\r
        System.out.println(">>> Standardized Enterprise JSON Error Payload:");\r
        error.printJsonPayload();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_006: Exception Handling Real-World Lab\r
Topic 1: Unified API Error Response Model\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RFC 7807 ERROR MODEL FIELDS:\r
   - 'timestamp'  : Instant.now() in UTC.\r
   - 'status'     : HTTP status code (400, 404, 500).\r
   - 'errorCode'  : Machine-parseable identifier ('PAY_4001').\r
   - 'message'    : Descriptive string.\r
   - 'path'       : Endpoint URI ('/api/v1/enroll').\r
   - 'fieldErrors': Map of specific validation failures.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What are the standard fields recommended by RFC 7807 (Problem Details for HTTP APIs) in a unified enterprise error response model?",shortAnswer:"1. 'timestamp': UTC Instant of failure. 2. 'status': HTTP status integer (e.g. 400, 404, 500). 3. 'errorCode': Domain-specific business error code string (e.g. 'ERR_VALIDATION_4001'). 4. 'message': Human-readable summary. 5. 'path': Request endpoint URI path. 6. 'fieldErrors': Key-value map of invalid form fields.",explanation:"Provides consistent, machine-parseable error responses across all REST microservices.",hint:"timestamp, status, errorCode, message, path, and fieldErrors map.",level:"Intermediate",codeExample:"public record ApiError(Instant time, int status, String code, String message, String path) {}"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"REST Error DTO"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Designing a Unified Enterprise API Error Response Model (RFC 7807 Pattern)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build industry-standard REST error contracts: crafting immutable DTOs carrying timestamps, HTTP status codes, machine error codes, and field-level validation maps."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ApiErrorResponse.java",highlightLines:[7,13,14,15,16,17,18,20,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"API Error Model FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 004_006 Topic 1: API Error Response Model",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_006_topic1_api_error_response_note.txt"})}),e.jsx(a,{note:"Every modern REST API you build should return a clean JSON payload like ApiErrorResponse whenever an error occurs! Clients like React and Flutter can easily parse fieldErrors and display red outlines on form inputs! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 004_006: Exception Handling Real-World Lab\r
 * Topic 2: Implementing a Global Exception Interceptor Simulation (@ControllerAdvice Pattern)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.util.Collections;\r
\r
public class GlobalExceptionInterceptorSimulationDemo {\r
\r
    // Simulated Global Exception Gateway (@ControllerAdvice / Interceptor):\r
    public static class GlobalExceptionHandlerGateway {\r
\r
        public static ApiErrorResponse handleException(Throwable ex, String requestPath) {\r
            if (ex instanceof UserNotFoundException unfe) {\r
                return new ApiErrorResponse(404, "USER_NOT_FOUND", unfe.getMessage(), requestPath, null);\r
            }\r
            if (ex instanceof IllegalArgumentException iae) {\r
                return new ApiErrorResponse(400, "BAD_REQUEST_PARAM", iae.getMessage(), requestPath, null);\r
            }\r
            if (ex instanceof InsufficientBalanceException ibe) {\r
                return new ApiErrorResponse(422, "INSUFFICIENT_FUNDS", ibe.getMessage(), requestPath,\r
                        Collections.singletonMap("shortfall", String.valueOf(ibe.getShortfall())));\r
            }\r
\r
            // Fallback for unexpected internal crashes (HTTP 500):\r
            return new ApiErrorResponse(500, "INTERNAL_SERVER_ERROR", "An unexpected system error occurred", requestPath, null);\r
        }\r
    }\r
\r
    public static void simulateApiDispatch(String endpoint, Runnable action) {\r
        System.out.println("  [REQUEST INCOMING] " + endpoint);\r
        try {\r
            action.run();\r
            System.out.println("  [HTTP 200 OK] Request succeeded.\\n");\r
        } catch (Throwable t) {\r
            ApiErrorResponse errorPayload = GlobalExceptionHandlerGateway.handleException(t, endpoint);\r
            System.out.println("  [INTERCEPTED & CONVERTED TO REST PAYLOAD]");\r
            errorPayload.printJsonPayload();\r
            System.out.println();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: GLOBAL EXCEPTION INTERCEPTOR - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Simulating 404 Not Found:");\r
        simulateApiDispatch("/api/v1/students/USR_99", () -> {\r
            throw new UserNotFoundException("USR_99");\r
        });\r
\r
        System.out.println(">>> 2. Simulating 422 Unprocessable Entity (Insufficient Balance):");\r
        simulateApiDispatch("/api/v1/payments/pay", () -> {\r
            try {\r
                throw new InsufficientBalanceException(2000.0, 5000.0);\r
            } catch (InsufficientBalanceException e) {\r
                throw new RuntimeException(e); // Propagates to interceptor\r
            }\r
        });\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_006: Exception Handling Real-World Lab\r
Topic 2: Global Exception Interceptor\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GLOBAL INTERCEPTOR BENEFITS:\r
   - Centralizes error-to-JSON translation.\r
   - Eliminates duplicate try-catch blocks across 50 controllers.\r
   - Maps domain exceptions to HTTP status codes (404, 422, 500).\r
   - Uniform logging and telemetry across the application.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"How does a centralized Global Exception Interceptor (like Spring's @ControllerAdvice) transform error handling architecture in Java web applications?",shortAnswer:"It removes repetitive try-catch boilerplate from individual Controller endpoints. All unhandled exceptions bubble up to a single centralized interceptor gateway, which inspects the exception type, logs it once, and formats a standardized JSON ApiErrorResponse with appropriate HTTP status codes (400, 404, 422, 500).",explanation:"Standard enterprise architectural pattern for all modern Java REST services.",hint:"Centralizes error-to-HTTP mapping in one location, eliminating try-catch in controllers.",level:"Intermediate",codeExample:"@RestControllerAdvice public class GlobalErrorHandler { @ExceptionHandler ... }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Global Interceptor"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implementing a Global Exception Interceptor Simulation (",e.jsx("code",{className:"text-purple-400 font-mono",children:"@ControllerAdvice"})," Pattern)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Architect centralized error handling: simulating modern framework exception interceptors to automatically convert domain failures into standard JSON API payloads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"GlobalExceptionInterceptorSimulationDemo.java",highlightLines:[7,10,12,13,15,16,18,19,24,28,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Global Interceptor FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 004_006 Topic 2: Global Exception Interceptor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_006_topic2_global_interceptor_note.txt"})}),e.jsx(a,{note:"In Spring Boot, '@ControllerAdvice' works exactly like our GlobalExceptionHandlerGateway! It intercepts any error thrown anywhere in your app and turns it into a beautiful HTTP response! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 004_006: Exception Handling Real-World Lab\r
 * Topic 3: Building a Resilient Transaction Processor with Automatic Retry on Transient Failures\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.io.IOException;\r
\r
public class ResilientRetryTransactionProcessorDemo {\r
\r
    // Transient failure exception (Eligible for retry):\r
    public static class TransientNetworkException extends IOException {\r
        public TransientNetworkException(String message) { super(message); }\r
    }\r
\r
    // Permanent failure exception (NOT eligible for retry):\r
    public static class NonRecoverableValidationException extends RuntimeException {\r
        public NonRecoverableValidationException(String message) { super(message); }\r
    }\r
\r
    // Enterprise Resilient Execution Engine with Exponential Backoff Retry:\r
    public static void executeWithAutomaticRetry(int maxAttempts, long initialBackoffMs, Runnable task) throws Exception {\r
        int attempt = 0;\r
        long currentBackoff = initialBackoffMs;\r
\r
        while (true) {\r
            attempt++;\r
            try {\r
                System.out.printf("  [ATTEMPT %d/%d] Executing transaction...%n", attempt, maxAttempts);\r
                task.run();\r
                System.out.println("  [SUCCESS] Transaction committed on attempt #" + attempt);\r
                return;\r
            } catch (Exception ex) {\r
                // If it's a permanent error, fast-fail immediately without wasting retries!\r
                if (ex instanceof NonRecoverableValidationException) {\r
                    System.out.println("  [FATAL FAST-FAIL] Non-recoverable validation failure! Retries aborted.");\r
                    throw ex;\r
                }\r
\r
                if (attempt >= maxAttempts) {\r
                    System.out.printf("  [RETRY EXHAUSTED] Failed after %d attempts! Escalating failure.%n", maxAttempts);\r
                    throw new IllegalStateException("Operation failed after " + maxAttempts + " attempts", ex);\r
                }\r
\r
                System.out.printf("  [TRANSIENT FAILURE] %s. Retrying in %d ms...%n", ex.getMessage(), currentBackoff);\r
                Thread.sleep(currentBackoff);\r
                currentBackoff *= 2; // Exponential backoff\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: RESILIENT AUTOMATIC RETRY ENGINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Simulating Transient Database Glitch (Recovers on Attempt 3):");\r
        int[] attemptsCounter = { 0 };\r
\r
        executeWithAutomaticRetry(4, 50, () -> {\r
            attemptsCounter[0]++;\r
            if (attemptsCounter[0] < 3) {\r
                throw new RuntimeException("Transient lock timeout at Barrackpore data cluster!");\r
            }\r
            System.out.println("    -> Core billing calculation finished successfully.");\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_006: Exception Handling Real-World Lab\r
Topic 3: Resilient Automatic Retry Engine\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESILIENT RETRY PATTERNS:\r
   - Differentiate Transient (retryable) from Permanent (fast-fail) errors.\r
   - Max attempts cap (e.g. 3 attempts).\r
   - Exponential Backoff: double sleep interval between attempts (50ms, 100ms, 200ms).\r
   - Escalate with cause if retries exhausted.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How does an enterprise Resilient Retry Engine distinguish between Transient and Permanent exceptions during fault tolerance recovery?",shortAnswer:"Transient exceptions (like network timeouts or database deadlock errors) represent temporary glitches that can succeed upon immediate or exponential backoff retry. Permanent exceptions (like validation failures or missing user records) will never succeed on retry and must FAST-FAIL immediately without wasting retries.",explanation:"Core design principle behind Spring Retry, Resilience4j, and AWS SDK client retries.",hint:"Transient errors are retried with exponential backoff; permanent errors fast-fail immediately.",level:"Advanced",codeExample:"if (e instanceof PermanentException) throw e; else retry();"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Fault Tolerance"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Building a Resilient Transaction Processor with Automatic Retry on Transient Failures"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build self-healing distributed microservices: implementing exponential backoff retry policies for transient glitches while fast-failing permanent validation errors."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ResilientRetryTransactionProcessorDemo.java",highlightLines:[7,10,15,19,20,26,27,30,31,35,36,40,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Resilient Retry FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:E,title:"Module 004_006 Topic 3: Resilient Retry Engine",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_006_topic3_resilient_retry_note.txt"})}),e.jsx(a,{note:"In high-volume systems like GST filing or payment gateways, 80% of network hiccups resolve if you just retry 100 milliseconds later! Building a smart retry loop makes your app virtually crash-proof! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 004_006: Exception Handling Real-World Lab\r
 * Topic 4: Handling Partial Batch Failures & Atomic Rollback Signals in Enterprise Java\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.exceptions;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class PartialBatchFailureRollbackDemo {\r
\r
    public static class StudentAdmissionItem {\r
        public final String name;\r
        public final int fee;\r
        public StudentAdmissionItem(String name, int fee) {\r
            this.name = name;\r
            this.fee = fee;\r
        }\r
    }\r
\r
    public static class BatchRollbackException extends Exception {\r
        private final int failedIndex;\r
        private final List<String> successfullyEnrolledBeforeRollback;\r
\r
        public BatchRollbackException(String msg, int index, List<String> enrolled, Throwable cause) {\r
            super(msg, cause);\r
            this.failedIndex = index;\r
            this.successfullyEnrolledBeforeRollback = new ArrayList<>(enrolled);\r
        }\r
\r
        public int getFailedIndex() { return failedIndex; }\r
        public List<String> getSuccessfullyEnrolledBeforeRollback() { return successfullyEnrolledBeforeRollback; }\r
    }\r
\r
    public static void executeAtomicBatchAdmission(List<StudentAdmissionItem> batch) throws BatchRollbackException {\r
        System.out.println("  [BATCH START] Processing batch of " + batch.size() + " admissions atomically...");\r
        List<String> committedStudents = new ArrayList<>();\r
\r
        for (int i = 0; i < batch.size(); i++) {\r
            StudentAdmissionItem item = batch.get(i);\r
            try {\r
                if (item.fee <= 0) {\r
                    throw new IllegalArgumentException("Invalid fee for student: " + item.name);\r
                }\r
                committedStudents.add(item.name);\r
                System.out.println("    [INSERTED] Item #" + (i + 1) + ": " + item.name + " (" + item.fee + " INR)");\r
            } catch (Exception itemEx) {\r
                System.out.printf("  [BATCH ERROR AT ITEM #%d] %s%n", i + 1, itemEx.getMessage());\r
                System.out.println("  [ROLLBACK INITIATED] Reverting all previous " + committedStudents.size() + " inserts...");\r
\r
                // Execute compensatory rollback logic:\r
                for (String rolledBack : committedStudents) {\r
                    System.out.println("    [REVERTED] Deleted provisional record for: " + rolledBack);\r
                }\r
\r
                throw new BatchRollbackException(\r
                        "Batch transaction aborted and rolled back due to error at index " + i,\r
                        i,\r
                        committedStudents,\r
                        itemEx\r
                );\r
            }\r
        }\r
\r
        System.out.println("  [BATCH COMMITTED] All records processed successfully.\\n");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ATOMIC BATCH ROLLBACK SIGNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentAdmissionItem> batch = new ArrayList<>();\r
        batch.add(new StudentAdmissionItem("Swadeep Paul", 8000));\r
        batch.add(new StudentAdmissionItem("Tuhina Das", 8000));\r
        batch.add(new StudentAdmissionItem("Corrupted Entry", -500)); // Will trigger rollback!\r
        batch.add(new StudentAdmissionItem("Abhronila Das", 8000));\r
\r
        try {\r
            executeAtomicBatchAdmission(batch);\r
        } catch (BatchRollbackException e) {\r
            System.out.println("\\n>>> SUPERVISOR AUDIT REPORT:");\r
            System.out.println("  Audit Message    : " + e.getMessage());\r
            System.out.println("  Failed Index     : " + e.getFailedIndex());\r
            System.out.println("  Reverted Students: " + e.getSuccessfullyEnrolledBeforeRollback());\r
            System.out.println("  Root Cause       : " + e.getCause().getMessage());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,R=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 004_006: Exception Handling Real-World Lab\r
Topic 4: Batch Failures & Rollback\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BATCH ATOMICITY PATTERN:\r
   - Track committed items in a provisional list.\r
   - On error: catch exception, loop to compensate/revert committed items.\r
   - Throw specialized 'BatchRollbackException' with root cause and audit details.\r
   - Prevents partial phantom data corruption.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"How do custom rollback exceptions preserve transaction atomicity when processing bulk data batches?",shortAnswer:"When an individual item inside a batch loop fails, the catch block intercepts the item error, executes compensatory rollback operations on previously processed items in that batch, and throws a specialized 'BatchRollbackException' carrying the list of rolled-back items and root cause for supervisory auditing.",explanation:"Standard pattern in bulk payroll, batch invoice processing, and ETL pipelines.",hint:"Reverts previous batch items upon error and throws a BatchRollbackException carrying audit metadata.",level:"Intermediate",codeExample:"catch (Exception e) { rollbackAll(processedList); throw new BatchRollbackEx(e); }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 004_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Batch Atomicity"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Handling Partial Batch Failures with Atomic Rollback Signals"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Implement robust transactional pipelines: catching partial batch errors, executing compensatory rollbacks, and propagating structured audit metadata to supervisors."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"PartialBatchFailureRollbackDemo.java",highlightLines:[7,15,17,28,38,39,42,43,46]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Rollback FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:R,title:"Module 004_006 Topic 4: Batch Rollbacks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"004_006_topic4_batch_rollback_note.txt"})}),e.jsx(a,{note:"If you are importing 100 student invoices from Excel and row 50 has corrupted data, you must either rollback all 49 previous rows or log the failure cleanly! Never leave half the data in the database! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{k as T,C as a,N as b,j as c,P as d};
