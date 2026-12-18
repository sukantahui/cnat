import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 15: Real-World Architecture: PaymentService Depending on PaymentGateway Interface\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class RealWorldPaymentServiceArchitectureDemo {\r
\r
    public interface PaymentGateway {\r
        boolean processTransaction(String traineeName, double amount);\r
        String getProviderName();\r
    }\r
\r
    public static class RazorpayGateway implements PaymentGateway {\r
        public boolean processTransaction(String trainee, double amount) {\r
            System.out.printf("  [RAZORPAY] Charging ₹%.2f to %s via UPI/QR Gateway.\\n", amount, trainee);\r
            return true;\r
        }\r
        public String getProviderName() { return "Razorpay India"; }\r
    }\r
\r
    public static class StripeGlobalGateway implements PaymentGateway {\r
        public boolean processTransaction(String trainee, double amount) {\r
            System.out.printf("  [STRIPE] Charging $%.2f equivalent to %s via International Card.\\n", (amount / 86.0), trainee);\r
            return true;\r
        }\r
        public String getProviderName() { return "Stripe Global"; }\r
    }\r
\r
    public static class AcademyFeeManagementService {\r
        private PaymentGateway gateway;\r
\r
        public AcademyFeeManagementService(PaymentGateway gateway) {\r
            this.gateway = gateway;\r
        }\r
\r
        public void collectFee(String trainee, double amount) {\r
            System.out.println("  Initiating fee payment using: " + gateway.getProviderName());\r
            boolean success = gateway.processTransaction(trainee, amount);\r
            if (success) {\r
                System.out.println("  [FEE AUDIT] Payment receipt registered in Barrackpore Accounts Ledger.\r
");\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: REAL-WORLD PAYMENT GATEWAY ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AcademyFeeManagementService domesticFee = new AcademyFeeManagementService(new RazorpayGateway());\r
        domesticFee.collectFee("Swadeep Paul", 15000.0);\r
\r
        AcademyFeeManagementService internationalFee = new AcademyFeeManagementService(new StripeGlobalGateway());\r
        internationalFee.collectFee("Abhronila Das", 25000.0);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 15: Real-World PaymentGateway Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ENTERPRISE PAYMENT ARCHITECTURE:\r
   - Interface: 'PaymentGateway' contract (processTransaction, getProviderName).\r
   - Implementations: 'RazorpayGateway', 'StripeGlobalGateway', 'PaytmGateway'.\r
   - Service: 'AcademyFeeManagementService' (Depends only on Interface).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"How does the PaymentGateway interface enable modular enterprise banking architectures?",shortAnswer:"The core fee service is completely agnostic of banking SDKs (Razorpay, Stripe, Paytm). Any provider can be plugged in or swapped via configuration without touching accounting or checkout logic.",explanation:"Demonstrates true inversion of control and clean software boundaries.",hint:"Decouples checkout business logic from concrete payment provider SDKs.",level:"Intermediate",codeExample:"// PaymentService depends only on PaymentGateway interface"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Financial Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Real-World Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"PaymentService"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"PaymentGateway"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build a real-world enterprise payment orchestration layer: decoupling financial checkout workflows from third-party vendor SDKs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"RealWorldPaymentServiceArchitectureDemo.java",highlightLines:[10,15,23,31,48,51]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Payment Architecture FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 002_008 Topic 15: Payment Service Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic15_payment_arch_note.txt"})}),e.jsx(n,{note:"In production systems, you never hardcode a payment vendor inside your checkout class. You write to the PaymentGateway interface so switching from Razorpay to Stripe is a 1-line configuration change! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
 * Topic 16: Real-World Architecture: CloudStorageProvider Capstone (AWS S3, Azure Blob, Google Cloud)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interfaces;\r
\r
public class RealWorldCloudStorageProviderCapstoneDemo {\r
\r
    public interface CloudStorageProvider {\r
        // Abstract Core API\r
        void storeObject(String bucket, String key, byte[] content);\r
        byte[] fetchObject(String bucket, String key);\r
\r
        // Java 8 Default method: Health check\r
        default boolean pingHealthCheck() {\r
            System.out.println("  [CLOUD PING] Provider endpoint healthy & reachable.");\r
            return true;\r
        }\r
\r
        // Java 8 Static method: Storage calculator\r
        static double bytesToMegaBytes(long bytes) {\r
            return bytes / (1024.0 * 1024.0);\r
        }\r
    }\r
\r
    public static class AwsS3StorageProvider implements CloudStorageProvider {\r
        @Override\r
        public void storeObject(String bucket, String key, byte[] content) {\r
            System.out.printf("  [AWS S3] Uploaded key '%s' to S3 Bucket '%s' (%d bytes)\\n", key, bucket, content.length);\r
        }\r
\r
        @Override\r
        public byte[] fetchObject(String bucket, String key) {\r
            System.out.printf("  [AWS S3] GET request for key '%s' from bucket '%s'\\n", key, bucket);\r
            return new byte[256];\r
        }\r
    }\r
\r
    public static class AzureBlobStorageProvider implements CloudStorageProvider {\r
        @Override\r
        public void storeObject(String container, String blobName, byte[] content) {\r
            System.out.printf("  [AZURE BLOB] PutBlob '%s' in container '%s' (%d bytes)\\n", blobName, container, content.length);\r
        }\r
\r
        @Override\r
        public byte[] fetchObject(String container, String blobName) {\r
            System.out.printf("  [AZURE BLOB] GetBlob '%s' from container '%s'\\n", blobName, container);\r
            return new byte[256];\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: CLOUD STORAGE PROVIDER CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CloudStorageProvider storage = new AwsS3StorageProvider();\r
        storage.pingHealthCheck();\r
        storage.storeObject("barrackpore-backups", "trainee_submissions.tar.gz", new byte[1048576]);\r
        storage.fetchObject("barrackpore-backups", "trainee_submissions.tar.gz");\r
\r
        System.out.println("  File size in MB: " + CloudStorageProvider.bytesToMegaBytes(1048576) + " MB");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 002_008 INTERFACES & MULTIPLE INHERITANCE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_008: Interfaces, Default/Static Methods & Multiple Inheritance\r
Topic 16: CloudStorageProvider Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 002_008 SUMMARY:\r
   - Interfaces define 100% abstract behavioral contracts.\r
   - Fields are implicitly 'public static final' constants.\r
   - Methods are implicitly 'public abstract'.\r
   - Java 8 added 'default' and 'static' methods; Java 9 added 'private' methods.\r
   - Multi-interface inheritance supported via 'implements A, B, C'.\r
   - Program to interfaces to achieve loose coupling and easy testing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does the CloudStorageProvider capstone synthesize all interface evolutions (abstract, default, and static methods)?",shortAnswer:"It defines abstract core operations (store/fetch), a backward-compatible default health-check method ('pingHealthCheck()'), and a static utility converter ('bytesToMegaBytes()'), creating a unified, multi-cloud storage abstraction.",explanation:"Showcases modern Java interface design patterns in enterprise cloud architectures.",hint:"Combines abstract operations, default health-checks, and static utilities in 1 interface.",level:"Advanced",codeExample:"// Complete multi-cloud capstone in Topic 16"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_008 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Real-World Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"CloudStorageProvider"})," Capstone"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize all interface features (abstract, default, static, private, SAM) into a multi-cloud storage driver: supporting AWS S3, Azure Blob, and GCP."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"RealWorldCloudStorageProviderCapstoneDemo.java",highlightLines:[10,12,16,22,28,47]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Cloud Storage Capstone FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_008 Topic 16: Cloud Storage Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_008_topic16_cloud_storage_note.txt"})}),e.jsx(n,{note:"Congratulations on completing Module 002_008! You have mastered the full evolution of Java Interfaces—from pure abstract contracts to default, static, and private methods in modern cloud systems! — Sukanta Hui"})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"}));export{g as T,h as a};
