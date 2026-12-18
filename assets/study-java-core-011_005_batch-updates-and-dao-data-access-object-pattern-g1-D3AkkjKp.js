import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 5: BatchUpdateException - Handling Partial Failures\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.BatchUpdateException;\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class HandlingBatchUpdateExceptionDemo {\r
\r
    public static void executeBatchWithExceptionInspection(Connection conn) throws SQLException {\r
        conn.setAutoCommit(false);\r
        String sql = "INSERT INTO accounts (account_id, balance) VALUES (?, ?)";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            // Adding batch items (item 2 contains deliberate duplicate key error)\r
            pstmt.setInt(1, 101); pstmt.setDouble(2, 5000.0); pstmt.addBatch();\r
            pstmt.setInt(1, 101); pstmt.setDouble(2, 2000.0); pstmt.addBatch(); // Duplicate!\r
            pstmt.setInt(1, 103); pstmt.setDouble(2, 8000.0); pstmt.addBatch();\r
\r
            pstmt.executeBatch();\r
            conn.commit();\r
\r
        } catch (BatchUpdateException bue) {\r
            System.err.println("   [BATCH EXCEPTION]: " + bue.getMessage());\r
            int[] updateCounts = bue.getUpdateCounts();\r
\r
            System.out.println("   [INSPECTION OF UPDATE COUNTS]:");\r
            for (int i = 0; i < updateCounts.length; i++) {\r
                if (updateCounts[i] >= 0) {\r
                    System.out.println("     Item #" + (i + 1) + ": Succeeded (" + updateCounts[i] + " rows)");\r
                } else if (updateCounts[i] == Statement.SUCCESS_NO_INFO) {\r
                    System.out.println("     Item #" + (i + 1) + ": Succeeded (No info)");\r
                } else if (updateCounts[i] == Statement.EXECUTE_FAILED) {\r
                    System.err.println("     Item #" + (i + 1) + ": FAILED! ❌");\r
                }\r
            }\r
\r
            conn.rollback(); // Rollback everything cleanly\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: BATCHUPDATEEXCEPTION HANDLING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY METHODS OF java.sql.BatchUpdateException:");\r
        System.out.println("  1. bue.getUpdateCounts() : Returns int[] array showing the outcome of statements in the batch up to failure.");\r
        System.out.println("  2. bue.getNextException(): Chained SQLExceptions providing detailed error codes.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 5: Handling BatchUpdateException\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS BATCHUPDATEEXCEPTION:\r
   - Subclass of 'SQLException' thrown when an error occurs during batch execution.\r
\r
2. 'getUpdateCounts()' CODES:\r
   - int value &gt;= 0 : Row update count for successful statement.\r
   - 'Statement.SUCCESS_NO_INFO' (-2) : Success without row count.\r
   - 'Statement.EXECUTE_FAILED' (-3) : Specific statement failed.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What specific exception class is thrown by JDBC when one or more statements in a batch fail to execute?",shortAnswer:"java.sql.BatchUpdateException",explanation:"Specialized SQLException subclass containing partial batch results.",hint:"java.sql.BatchUpdateException",level:"Beginner",codeExample:"catch (BatchUpdateException bue) { int[] counts = bue.getUpdateCounts(); }"},{question:"How can you determine which specific statements succeeded prior to the failure when a BatchUpdateException is caught?",shortAnswer:"By calling bue.getUpdateCounts(), which returns an int[] array indicating the execution outcome for each statement executed before the error was encountered.",explanation:"Provides granular post-mortem analysis of batch executions.",hint:"Call bue.getUpdateCounts() and inspect the returned array.",level:"Intermediate",codeExample:"int[] counts = bue.getUpdateCounts();"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["BatchUpdateException: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Handling Partial Failures"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Inspecting partial batch outcomes: analyzing BatchUpdateException, inspecting getUpdateCounts(), and determining which batch items succeeded vs failed."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"HandlingBatchUpdateExceptionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 011_005 Topic 5: Handling BatchUpdateException",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic5_handling_batchupdateexception_note.txt"})}),e.jsx(r,{note:"When item #7 in a 10-item batch fails (e.g. duplicate key), the driver throws a java.sql.BatchUpdateException! You can call bue.getUpdateCounts() to see exactly which items succeeded before the failure occurred! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 6: The DAO (Data Access Object) Pattern - Architecture & Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class DaoPatternOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE DAO DESIGN PATTERN OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 PILLARS OF DAO ARCHITECTURE:");\r
        System.out.println("  1. ENTITY / MODEL  : Plain Java class/record representing domain data (e.g. Student).");\r
        System.out.println("  2. DAO INTERFACE   : Pure Java interface declaring CRUD operations (e.g. StudentDao).");\r
        System.out.println("  3. DAO IMPL        : Concrete class containing JDBC queries and connection logic (e.g. StudentDaoJdbcImpl).");\r
        System.out.println("  4. SERVICE LAYER   : Business workflows that invoke DAO methods without knowing about SQL!\\n");\r
\r
        System.out.println(">>> CORE ADVANTAGES:");\r
        System.out.println("  - Separation of Concerns: SQL changes do not affect business logic.");\r
        System.out.println("  - Swappable Persistence : Can switch from MySQL to PostgreSQL or SQLite by writing a new DAO implementation!");\r
        System.out.println("  - 100% Unit Testable    : Services can be tested using Mock DAOs without needing a live database.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 6: DAO Pattern Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE DAO PATTERN:\r
   - A structural pattern that encapsulates all access to the data source.\r
   - The DAO manages the connection with the database and hides SQL complexity from the business layer.\r
\r
2. CORE LAYERS:\r
   - Presentation / Controller → Service Layer → DAO Interface → JDBC Driver → Database.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the primary architectural purpose of the Data Access Object (DAO) pattern?",shortAnswer:"To isolate all low-level data access, SQL queries, and database connection logic behind a clean Java interface, decoupling the business service layer from specific database storage technologies.",explanation:"Promotes separation of concerns and single responsibility.",hint:"Isolates SQL queries and data access logic behind clean Java interfaces.",level:"Beginner",codeExample:"Service Layer → StudentDao (Interface) → StudentDaoJdbcImpl (SQL/JDBC)"},{question:"How does the DAO pattern enable easy unit testing of business service components?",shortAnswer:"Because services depend on the DAO interface rather than concrete JDBC classes, test suites can inject in-memory Mock DAO implementations, allowing service logic to be tested instantly without running a real database.",explanation:"Enables fast, dependency-free test execution.",hint:"Services can be tested using Mock DAOs without needing a live database.",level:"Intermediate",codeExample:"StudentService service = new StudentService(new MockStudentDao());"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The DAO (Data Access Object) Pattern: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Architecture & Overview"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Separating concerns: isolating database access code from core business logic using the enterprise standard DAO design pattern."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"DaoPatternOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_005 Topic 6: DAO Pattern Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic6_dao_pattern_overview_note.txt"})}),e.jsx(r,{note:"Never write SQL statements inside your GUI button listeners or web controllers! The DAO pattern puts all database code behind clean Java interfaces so your business logic stays 100% clean and database-independent! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 7: Decoupling Business Logic - Service vs DAO Separation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class DecouplingBusinessLogicDemo {\r
\r
    public record Student(int id, String name, double score, String center) {}\r
\r
    // 1. Clean DAO Contract (Zero java.sql imports!):\r
    public interface StudentDao {\r
        Optional<Student> findById(int id);\r
        List<Student> findByCenter(String center);\r
        void save(Student student);\r
    }\r
\r
    // 2. Pure Business Service Layer:\r
    public static class StudentScholarshipService {\r
        private final StudentDao studentDao;\r
\r
        public StudentScholarshipService(StudentDao studentDao) {\r
            this.studentDao = studentDao; // Dependency Injection!\r
        }\r
\r
        public double calculateScholarshipBonus(int studentId) {\r
            // Pure domain business logic:\r
            return studentDao.findById(studentId)\r
                .map(s -> s.score() >= 90.0 ? 5000.0 : 1000.0)\r
                .orElse(0.0);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: DECOUPLING BUSINESS LOGIC & DAO SEPARATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CLEAN SEPARATION RULE:");\r
        System.out.println("  - Service Layer : Contains business rules, validations, calculations, and transaction orchestration.");\r
        System.out.println("  - DAO Layer     : Contains SQL strings, PreparedStatement binding, and ResultSet mapping.");\r
        System.out.println("  - Result        : Business logic contains 0 lines of SQL and 0 java.sql imports!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 7: Decoupling Business Logic\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESPONSIBILITY MATRIX:\r
   - DAO     : 'save()', 'delete()', 'findById()' (Translates Java objects to/from SQL tables).\r
   - Service : 'enrollStudent()', 'applyDiscount()', 'validateEligibility()' (Enforces business rules).\r
\r
2. DEPENDENCY INJECTION:\r
   - Services accept DAO interfaces via constructor injection, enabling easy mocking.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why should business Service classes never import java.sql.* or execute SQL queries directly?",shortAnswer:"Because coupling business logic with SQL queries violates the Single Responsibility Principle, makes business rules impossible to unit-test without a database, and prevents switching persistence technologies without rewriting business code.",explanation:"Preserves clean architectural boundaries and separation of concerns.",hint:"Violates separation of concerns and prevents unit testing without a database.",level:"Beginner",codeExample:"Service classes should only consume Domain Models and DAO Interfaces."},{question:"How does Constructor Dependency Injection help wire DAOs into Services?",shortAnswer:"By passing the DAO interface instance into the Service constructor, the service remains decoupled from any specific implementation, allowing production code to inject a JDBC DAO while tests inject a Mock DAO.",explanation:"Core pattern for loose coupling and testability.",hint:"Passes DAO interface to service constructor for loose coupling.",level:"Intermediate",codeExample:"public UserService(UserDao dao) { this.dao = dao; }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Decoupling Business Logic: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Service vs DAO Separation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Architectural hygiene: why service classes should never import java.sql.* and how clean domain contracts maintain modularity."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"DecouplingBusinessLogicDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 011_005 Topic 7: Decoupling Business Logic",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic7_decoupling_business_logic_note.txt"})}),e.jsx(r,{note:"Rule of thumb: If you see `import java.sql.*` inside a Service or Controller class, reject the Pull Request! Only DAO classes should touch SQL and ResultSets! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 8: Generic Base DAO Interface - GenericDao<T, ID>\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.io.Serializable;\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class GenericBaseDaoInterfaceDemo {\r
\r
    // 1. Standard Generic DAO Interface (Spring Data / Hibernate style):\r
    public interface GenericDao<T, ID extends Serializable> {\r
        Optional<T> findById(ID id);\r
        List<T> findAll();\r
        T save(T entity);\r
        void update(T entity);\r
        boolean deleteById(ID id);\r
        long count();\r
    }\r
\r
    // 2. Specific Entity Domain Model:\r
    public record Student(Integer id, String name, String center) {}\r
\r
    // 3. Entity-specific DAO Interface inheriting standard CRUD:\r
    public interface StudentDao extends GenericDao<Student, Integer> {\r
        // Additional domain-specific query methods:\r
        List<Student> findByCenter(String center);\r
        List<Student> findTopScorers(int limit);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: GENERIC BASE DAO INTERFACE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE POWER OF GENERICDAO<T, ID>:");\r
        System.out.println("  1. Standardizes CRUD contracts across all application entities (Student, Teacher, Course, Invoice).");\r
        System.out.println("  2. Type Safety : Generics guarantee strong compile-time types for IDs and Return values.");\r
        System.out.println("  3. Extensibility: Entity DAOs inherit 6 CRUD methods and only declare custom domain queries!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 8: Generic Base DAO Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERIC DAO INTERFACE DEFINITION:\r
   'public interface GenericDao<T, ID> {\r
        Optional<T> findById(ID id);\r
        List<T> findAll();\r
        void save(T entity);\r
        void update(T entity);\r
        void deleteById(ID id);\r
    }'\r
\r
2. TYPE PARAMETERS:\r
   - 'T'  : The Entity Domain type (e.g. 'Student', 'Invoice').\r
   - 'ID' : The Primary Key type (e.g. 'Integer', 'String', 'Long').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What are the advantages of creating a GenericDao<T, ID> base interface?",shortAnswer:"It standardizes standard CRUD method signatures across all application entities, enforces compile-time type safety for entity and primary key types, and eliminates duplicate interface definitions for common database operations.",explanation:"The foundational abstraction behind Spring Data CrudRepository.",hint:"Standardizes CRUD method signatures and eliminates duplicate interface code.",level:"Intermediate",codeExample:"public interface StudentDao extends GenericDao<Student, Integer> {}"},{question:"Why should findById(ID id) return Optional<T> instead of null?",shortAnswer:"To explicitly signal to callers that an entity with the requested primary key might not exist in the database, forcing null-safe handling and preventing NullPointerExceptions.",explanation:"Standard modern Java API design practice.",hint:"Signals that a record may not exist, preventing NullPointerExceptions.",level:"Beginner",codeExample:"Optional<T> findById(ID id);"}];function D(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Generic Base DAO Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"GenericDao<T, ID>"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Reusable CRUD templates: designing a strongly typed generic DAO interface with findById, findAll, save, update, and deleteById."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"GenericBaseDaoInterfaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 011_005 Topic 8: Generic Base DAO Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic8_generic_base_dao_interface_note.txt"})}),e.jsx(r,{note:"Instead of writing findById, save, and delete for every single entity in your project, create ONE GenericDao<T, ID> interface! All your specific DAOs can extend it and inherit standard CRUD methods for free! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 9: Concrete DAO Implementation - StudentDaoJdbcImpl\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import javax.sql.DataSource;\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class ConcreteDaoImplementationDemo {\r
\r
    public record Student(Integer id, String name, double score, String center) {}\r
\r
    public interface StudentDao {\r
        Optional<Student> findById(int id);\r
        List<Student> findAll();\r
        void save(Student student);\r
        boolean deleteById(int id);\r
    }\r
\r
    // Concrete JDBC DAO Implementation:\r
    public static class StudentDaoJdbcImpl implements StudentDao {\r
        private final DataSource dataSource;\r
\r
        public StudentDaoJdbcImpl(DataSource dataSource) {\r
            this.dataSource = dataSource;\r
        }\r
\r
        @Override\r
        public Optional<Student> findById(int id) {\r
            String sql = "SELECT student_id, name, score, center FROM students WHERE student_id = ?";\r
            try (Connection conn = dataSource.getConnection();\r
                 PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
                pstmt.setInt(1, id);\r
                try (ResultSet rs = pstmt.executeQuery()) {\r
                    if (rs.next()) {\r
                        return Optional.of(new Student(\r
                            rs.getInt("student_id"),\r
                            rs.getString("name"),\r
                            rs.getDouble("score"),\r
                            rs.getString("center")\r
                        ));\r
                    }\r
                }\r
            } catch (SQLException ex) {\r
                throw new RuntimeException("Data access error in findById: " + ex.getMessage(), ex);\r
            }\r
            return Optional.empty();\r
        }\r
\r
        @Override\r
        public List<Student> findAll() {\r
            String sql = "SELECT student_id, name, score, center FROM students ORDER BY name ASC";\r
            List<Student> list = new ArrayList<>();\r
            try (Connection conn = dataSource.getConnection();\r
                 PreparedStatement pstmt = conn.prepareStatement(sql);\r
                 ResultSet rs = pstmt.executeQuery()) {\r
\r
                while (rs.next()) {\r
                    list.add(new Student(\r
                        rs.getInt("student_id"),\r
                        rs.getString("name"),\r
                        rs.getDouble("score"),\r
                        rs.getString("center")\r
                    ));\r
                }\r
            } catch (SQLException ex) {\r
                throw new RuntimeException("Data access error in findAll: " + ex.getMessage(), ex);\r
            }\r
            return list;\r
        }\r
\r
        @Override\r
        public void save(Student s) {\r
            String sql = "INSERT INTO students (student_id, name, score, center) VALUES (?, ?, ?, ?)";\r
            try (Connection conn = dataSource.getConnection();\r
                 PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
                pstmt.setInt(1, s.id());\r
                pstmt.setString(2, s.name());\r
                pstmt.setDouble(3, s.score());\r
                pstmt.setString(4, s.center());\r
                pstmt.executeUpdate();\r
\r
            } catch (SQLException ex) {\r
                throw new RuntimeException("Data access error in save: " + ex.getMessage(), ex);\r
            }\r
        }\r
\r
        @Override\r
        public boolean deleteById(int id) {\r
            String sql = "DELETE FROM students WHERE student_id = ?";\r
            try (Connection conn = dataSource.getConnection();\r
                 PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
                pstmt.setInt(1, id);\r
                return pstmt.executeUpdate() > 0;\r
\r
            } catch (SQLException ex) {\r
                throw new RuntimeException("Data access error in deleteById: " + ex.getMessage(), ex);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: CONCRETE JDBC DAO IMPLEMENTATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("StudentDaoJdbcImpl encapsulates all SQL queries and connection handling safely.");\r
    }\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 9: Concrete DAO Implementation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BEST PRACTICES IN CONCRETE DAOS:\r
   - Accept 'javax.sql.DataSource' via constructor injection.\r
   - Use try-with-resources on 'conn', 'pstmt', and 'rs'.\r
   - Wrap checked 'SQLException' into unchecked domain 'DataAccessException' / 'RuntimeException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"Why should a DAO class receive a DataSource via its constructor rather than creating DriverManager connections manually?",shortAnswer:"To leverage connection pooling, enable easy configuration swapping between production connection pools and test databases, and avoid hardcoding database credentials inside data access classes.",explanation:"Standard Dependency Injection and connection pooling best practice.",hint:"Leverages connection pooling and enables swapping databases in tests.",level:"Intermediate",codeExample:"public StudentDaoJdbcImpl(DataSource dataSource) { this.ds = dataSource; }"},{question:"Why do modern DAO implementations translate checked SQLException into unchecked RuntimeExceptions?",shortAnswer:"Because callers in service or controller layers cannot meaningfully recover from low-level SQL syntax or socket connection failures; translating to unchecked exceptions prevents cluttering the entire business layer with checked throws clauses.",explanation:"Standard Spring Data and Hibernate exception translation pattern.",hint:"Prevents cluttering service methods with checked SQLExceptions that business logic cannot recover from.",level:"Intermediate",codeExample:"catch (SQLException e) { throw new DataAccessException(e); }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Concrete DAO Implementation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"StudentDaoJdbcImpl"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Production-ready CRUD implementation: managing DataSource connections, try-with-resources, and mapping SQL exceptions into domain exceptions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"ConcreteDaoImplementationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:A,title:"Module 011_005 Topic 9: Concrete DAO Implementation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic9_concrete_dao_implementation_note.txt"})}),e.jsx(r,{note:"Here is a complete, production-grade JDBC DAO implementation! Notice how it uses try-with-resources on every Connection, Statement, and ResultSet so there are NEVER any connection leaks! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{j as T,C as a,B as b,w as c,N as d};
