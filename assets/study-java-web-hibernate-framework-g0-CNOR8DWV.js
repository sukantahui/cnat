import{b as t,j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{F as v,T as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as c}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const S=`// JdbcExample.java\r
// Demonstrates traditional JDBC code to fetch students from a database.\r
// Note the manual steps: DriverManager, Connection, Statement, ResultSet, and exception handling.\r
\r
import java.sql.*;\r
\r
public class JdbcExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/school_db";\r
        String user = "root";\r
        String password = "password";\r
\r
        Connection conn = null;\r
        Statement stmt = null;\r
        ResultSet rs = null;\r
\r
        try {\r
            // 1. Load & register the driver (optional for modern JDBC)\r
            Class.forName("com.mysql.cj.jdbc.Driver");\r
\r
            // 2. Establish connection\r
            conn = DriverManager.getConnection(url, user, password);\r
\r
            // 3. Create statement\r
            stmt = conn.createStatement();\r
\r
            // 4. Execute query\r
            String sql = "SELECT id, name, age FROM student";\r
            rs = stmt.executeQuery(sql);\r
\r
            // 5. Process result set (manual mapping)\r
            while (rs.next()) {\r
                int id = rs.getInt("id");\r
                String name = rs.getString("name");\r
                int age = rs.getInt("age");\r
                System.out.println("Student: " + id + ", " + name + ", " + age);\r
            }\r
        } catch (ClassNotFoundException | SQLException e) {\r
            e.printStackTrace();\r
        } finally {\r
            // 6. Close resources (boilerplate)\r
            try { if (rs != null) rs.close(); } catch (SQLException e) { e.printStackTrace(); }\r
            try { if (stmt != null) stmt.close(); } catch (SQLException e) { e.printStackTrace(); }\r
            try { if (conn != null) conn.close(); } catch (SQLException e) { e.printStackTrace(); }\r
        }\r
    }\r
}`,j=`// HibernateOrmExample.java\r
// Using Hibernate (ORM) to achieve the same result with minimal code.\r
// Entity class Student is mapped to the database table.\r
\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import java.util.List;\r
\r
public class HibernateOrmExample {\r
    public static void main(String[] args) {\r
        // 1. Build SessionFactory (once per application)\r
        SessionFactory factory = new Configuration()\r
                .configure("hibernate.cfg.xml")\r
                .addAnnotatedClass(Student.class)\r
                .buildSessionFactory();\r
\r
        // 2. Open session\r
        Session session = factory.getCurrentSession();\r
\r
        try {\r
            // 3. Start transaction\r
            session.beginTransaction();\r
\r
            // 4. Execute HQL query – no SQL strings!\r
            List<Student> students = session.createQuery("from Student", Student.class).getResultList();\r
\r
            // 5. Process results – already mapped to Java objects\r
            for (Student s : students) {\r
                System.out.println("Student: " + s.getId() + ", " + s.getName() + ", " + s.getAge());\r
            }\r
\r
            // 6. Commit transaction\r
            session.getTransaction().commit();\r
        } finally {\r
            factory.close();\r
        }\r
    }\r
}\r
\r
// Entity class (simplified)\r
// @Entity\r
// @Table(name = "student")\r
// class Student {\r
//     @Id\r
//     @GeneratedValue(strategy = GenerationType.IDENTITY)\r
//     @Column(name = "id")\r
//     private int id;\r
//     \r
//     @Column(name = "name")\r
//     private String name;\r
//     \r
//     @Column(name = "age")\r
//     private int age;\r
//     \r
//     // getters & setters ...\r
// }`,E=[{question:"What is the primary difference between JDBC and ORM?",shortAnswer:"JDBC requires manual SQL and object mapping; ORM automates these tasks.",explanation:"JDBC is a low-level API where developers write SQL and manually map ResultSet to objects. ORM frameworks like Hibernate map Java objects directly to database tables, generating SQL automatically and reducing boilerplate.",hint:"Think about the level of abstraction and who writes the SQL.",level:"moderate",codeExample:`JDBC: String sql = "SELECT * FROM user";
ORM: session.createQuery("from User", User.class);`},{question:"What is the N+1 query problem in ORM?",shortAnswer:"When one query fetches parent entities and then N additional queries fetch each child collection.",explanation:"Example: fetching 10 students lazily loads each student's addresses. That's 1 query for students + 10 queries for addresses = 11 queries. Can be solved with JOIN FETCH or batch fetching.",hint:"Watch out for lazy loading inside loops.",level:"expert",codeExample:`// Problem:
List<Student> students = session.createQuery("from Student").list();
for(Student s: students) { s.getAddresses().size(); }
// Solution:
session.createQuery("from Student s join fetch s.addresses").list();`},{question:"Can you use both JDBC and Hibernate in the same application?",shortAnswer:"Yes, but careful with transaction boundaries and session management.",explanation:"Common pattern: use Hibernate for CRUD, fallback to JDBC for bulk operations or complex reporting queries. Ensure both use the same DataSource to avoid locking issues.",hint:"Spring's JdbcTemplate can work alongside Hibernate SessionFactory.",level:"expert",codeExample:`// Get raw connection from Hibernate session
Session session = entityManager.unwrap(Session.class);
session.doWork(connection → { /* JDBC code */ });`},{question:"What is the role of @Transactional in Spring Data JPA compared to manual JDBC transactions?",shortAnswer:"@Transactional declaratively manages transaction boundaries; JDBC requires manual commit/rollback.",explanation:"In JDBC you call connection.commit() and connection.rollback(). With ORM and Spring, @Transactional wraps the method in a transaction, flushes the session automatically, and rolls back on runtime exception.",hint:"Think about exception propagation and declarative vs imperative.",level:"moderate",codeExample:`@Transactional
public void saveStudent(Student s) {
    // no explicit commit needed
    studentRepository.save(s);
}`},{question:"How does Hibernate's first-level cache compare to JDBC?",shortAnswer:"First-level cache is session-scoped and reduces duplicate SELECTs; JDBC has no built-in cache.",explanation:"Within a Hibernate session, if you fetch the same entity twice by ID, only one SQL query is executed. JDBC would execute two queries unless you manually cache the result.",hint:"Try fetching the same object twice in a single session.",level:"moderate",codeExample:`Session s = factory.openSession();
Book b1 = s.get(Book.class, 1L); // SQL executed
Book b2 = s.get(Book.class, 1L); // from cache, no SQL`},{question:"What is the difference between get() and load() in Hibernate?",shortAnswer:"get() immediately hits the database and returns null if not found; load() returns a proxy and throws exception if not found.",explanation:"get() is suitable when you need the data right away. load() is useful when you only need a reference (e.g., setting parent for a child) without actually fetching the state.",hint:"Consider performance and existence guarantees.",level:"moderate",codeExample:`Book b = session.load(Book.class, id); // no SQL
b.getTitle(); // SQL now`},{question:"What is the main advantage of using HQL over native SQL?",shortAnswer:"HQL is object-oriented, database-independent, and supports polymorphic queries.",explanation:"HQL works with entity names and property names, not table/column names. It reduces vendor lock-in. JDBC's native SQL ties you to a specific database dialect.",hint:"Switching from MySQL to PostgreSQL – what changes?",level:"moderate",codeExample:`// HQL
from Student s where s.age > 18
// Native SQL
SELECT * FROM student WHERE age > 18`},{question:"Explain the concept of 'dirty checking' in ORM. How is it different from JDBC?",shortAnswer:"Hibernate automatically detects changes to managed entities and issues UPDATEs at flush time; JDBC requires explicit UPDATE statements.",explanation:"When you modify a property of a persistent object, Hibernate compares snapshot and snapshot-dirty states during flush. JDBC forces developers to write and execute UPDATE manually.",hint:"Modify a student's name inside a transaction – do you need to call update()?",level:"expert",codeExample:`session.beginTransaction();
Student s = session.get(Student.class, 1L);
s.setName("New Name");
session.getTransaction().commit(); // UPDATE is auto-generated`},{question:"What is the purpose of the @GeneratedValue annotation? Is there a JDBC equivalent?",shortAnswer:"@GeneratedValue configures primary key generation strategies (AUTO, IDENTITY, SEQUENCE, TABLE). JDBC would require manual handling of generated keys via getGeneratedKeys().",explanation:"Hibernate abstracts the database-specific key generation. JDBC gives you more control but more boilerplate and portability issues.",hint:"Try using IDENTITY on MySQL vs SEQUENCE on PostgreSQL.",level:"moderate",codeExample:`@Id @GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;`},{question:"How does exception handling differ between JDBC and Hibernate?",shortAnswer:"JDBC throws SQLException (checked), while Hibernate uses HibernateException (unchecked) or PersistenceException (JPA).",explanation:"Unchecked exceptions in Hibernate simplify code because you don't have to catch every low-level SQL error. But you still need to handle constraint violations and roll back transactions.",hint:"Which one forces try-catch for every database call?",level:"moderate",codeExample:`// JDBC requires catch
} catch (SQLException e) { ... }
// Hibernate - no forced catch but you may handle PersistenceException`},{question:"What is the difference between fetch type LAZY and EAGER in ORM, and how does JDBC simulate it?",shortAnswer:"LAZY loads associations on-demand; EAGER loads them immediately (via JOIN or separate SELECT). JDBC would need explicit JOINs or separate queries to achieve either.",explanation:"EAGER can cause performance issues if overused (cartesian product). LAZY can cause LazyInitializationException if accessed outside session. JDBC gives full control but lacks automatic lazy loading.",hint:"Check when you open and close the session.",level:"expert",codeExample:`@OneToMany(fetch = FetchType.LAZY)
private List<Order> orders;`},{question:"How would you implement pagination in JDBC vs Hibernate?",shortAnswer:"JDBC uses LIMIT/OFFSET or ROWNUM; Hibernate provides setFirstResult() and setMaxResults() that work across databases.",explanation:"Hibernate translates these methods into database-specific pagination (e.g., LIMIT for MySQL, ROWNUM for Oracle). JDBC forces you to write dialect-specific SQL fragments.",hint:"What happens when you move from H2 to Oracle?",level:"moderate",codeExample:`// Hibernate
Query q = session.createQuery("from Student");
q.setFirstResult(20).setMaxResults(10);
// JDBC
String sql = "SELECT * FROM student LIMIT 10 OFFSET 20"; // MySQL only`},{question:"What are the benefits of using Hibernate's Criteria API over raw JDBC?",shortAnswer:"Criteria API allows dynamic, type-safe query building without string concatenation, reducing SQL injection risk.",explanation:"JDBC often requires concatenating user input into SQL strings, leading to injection vulnerabilities. Criteria API uses programmatic predicates and parameter binding.",hint:"How would you add a dynamic 'where' clause based on user input?",level:"moderate",codeExample:`// JPA CriteriaBuilder
cb.equal(root.get("name"), name);
// JDBC vulnerable version
String sql = "SELECT * FROM student WHERE name = '" + name + "'";`},{question:"How does connection pooling differ between bare JDBC and Hibernate?",shortAnswer:"JDBC requires manual pooling setup (e.g., HikariCP). Hibernate integrates pooling out-of-the-box via c3p0 or HikariCP configuration.",explanation:"JDBC DriverManager.getConnection() creates a new physical connection each time, which is expensive. Hibernate's connection pool reuses connections and dramatically improves performance.",hint:"Check your production logs for 'connection open/close'.",level:"expert",codeExample:`// Hibernate config
<property name="hibernate.c3p0.max_size">20</property>`},{question:"What is the purpose of hbm2ddl.auto in Hibernate, and is there a JDBC equivalent?",shortAnswer:"hbm2ddl.auto automates schema validation, update, or creation. JDBC has no built-in schema generation; you must use external tools or run DDL scripts manually.",explanation:"Common values: validate, update, create, create-drop. In development, 'update' (or 'create-drop') is convenient. In production, usually 'validate' or none.",hint:"What would 'create-drop' do to your data at application shutdown?",level:"moderate",codeExample:'<property name="hibernate.hbm2ddl.auto">update</property>'},{question:"Explain the concept of 'detached objects' in Hibernate. Does JDBC have anything similar?",shortAnswer:"Detached objects are persistent objects no longer associated with a session. JDBC has no concept of object state tracking; everything is manual.",explanation:"After session.close(), the object becomes detached. You can modify it and later merge() it back. JDBC would require re-fetching and comparing all fields manually.",hint:"Think about web applications where entities are sent to the UI.",level:"expert",codeExample:`session.close();
student.setName("New");
Session newSession = factory.openSession();
newSession.merge(student);`},{question:"What is the difference between Hibernate's @NaturalId and a regular column? When would you use JDBC for natural keys?",shortAnswer:"@NaturalId marks a business key (e.g., email) for caching and load-by-natural-id. JDBC requires manual queries for such lookups.",explanation:"Hibernate can cache natural ID lookups and provides loadByNaturalId() API. JDBC would need a SELECT by that column every time, with no automatic caching.",hint:"What if 'email' is unique and frequently used in WHERE clauses?",level:"expert",codeExample:`@NaturalId
private String email;
// usage
session.byNaturalId(User.class).using("email", email).load();`},{question:"How do you handle BLOB/CLOB data in JDBC vs Hibernate?",shortAnswer:"Both support BLOB/CLOB, but Hibernate provides @Lob and automatic conversion to byte[]/String, while JDBC requires streaming or getBlob() methods.",explanation:"Hibernate simplifies large object handling by mapping them directly to Java types. JDBC needs special handling (InputStream, Reader) and resource management.",hint:"What's the risk of reading a 100MB image into memory?",level:"moderate",codeExample:`@Lob
private byte[] photo; // Hibernate
// JDBC
Blob blob = rs.getBlob("photo");
InputStream is = blob.getBinaryStream();`},{question:"What is the 'Open Session in View' pattern, and why is it controversial?",shortAnswer:"OSIV keeps the Hibernate session open throughout the view rendering to avoid LazyInitializationException, but it can cause connection holding issues.",explanation:"In web apps, if you close session before rendering, lazy collections throw exception. OSIV delays closing until after view. However, it can lead to N+1 queries and holds DB connections longer.",hint:"Balance between convenience and scalability.",level:"expert",codeExample:`// Spring property
spring.jpa.open-in-view=true // default in some versions`},{question:"How does batch processing differ between JDBC and Hibernate?",shortAnswer:"JDBC uses addBatch() and executeBatch(); Hibernate uses batching properties and session.flush()/clear() to avoid memory overflow.",explanation:"Hibernate's batching is transparent but requires configuration (hibernate.jdbc.batch_size). Without batching, Hibernate may still issue many single INSERT statements. JDBC batching is explicit but faster for pure bulk inserts.",hint:"What happens to the persistence context when you insert 10000 entities?",level:"expert",codeExample:`// Hibernate batch
for(int i=0;i<10000;i++) {
    session.save(entity);
    if(i%50==0) { session.flush(); session.clear(); }
}`},{question:"What are the pros and cons of using native queries in Hibernate compared to pure JDBC?",shortAnswer:"Native queries in Hibernate return managed entities but bypass certain Hibernate optimizations; pure JDBC returns raw results and no caching.",explanation:"Hibernate's native queries can still map results to entities using @SqlResultSetMapping. However, they skip the first-level cache and might lead to stale data. Pure JDBC gives full control but no object mapping.",hint:"When do you absolutely need native query over HQL?",level:"expert",codeExample:`@Query(value = "SELECT * FROM student WHERE age > :age", nativeQuery = true)
List<Student> findByAgeNative(@Param("age") int age);`},{question:"Explain the purpose of the 'merge' operation versus 'update' in Hibernate. How would you handle similar logic in JDBC?",shortAnswer:"merge() copies state from a detached entity to a persistent entity; update() reattaches. JDBC would require manual field-by-field copy or an UPDATE statement.",explanation:"merge returns a managed copy, leaving the original unchanged. update throws exception if the object is detached and no database row exists. JDBC doesn't track states.",hint:"Try merging an entity that already exists in the session.",level:"expert",codeExample:"Student managed = session.merge(detachedStudent); // safer"},{question:"What is Hibernate's 'version-less' optimistic locking with @OptimisticLock(excluded)?",shortAnswer:"It allows excluding certain fields from version increment. JDBC must manually implement optimistic locking using a version column or timestamp.",explanation:"Hibernate uses a version column by default. But you can annotate fields as @OptimisticLock(excluded=true) so they don't cause version increments when modified. JDBC would need custom logic.",hint:"Useful for updating counters without changing the row version.",level:"expert",codeExample:`@Version private int version;
@OptimisticLock(excluded=true)
private int viewCount;`},{question:"How do you implement inheritance mapping in Hibernate (SINGLE_TABLE, JOINED, TABLE_PER_CLASS) and what's the JDBC alternative?",shortAnswer:"Hibernate provides three strategies; JDBC requires manual discriminator or separate table handling on every query.",explanation:"SINGLE_TABLE uses a discriminator column; JOINED uses normalized tables; TABLE_PER_CLASS creates a table per concrete class. JDBC would force you to UNION or join manually and map the result.",hint:"Which strategy gives the best performance for polymorphic queries?",level:"expert",codeExample:`@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Vehicle { }`},{question:"What is the 'Proxy Pattern' in Hibernate and how does it relate to lazy loading?",shortAnswer:"Hibernate uses dynamic proxies or bytecode enhancement to intercept method calls on lazy associations and load data on demand.",explanation:"When you call load() or access a lazy @ManyToOne, Hibernate returns a proxy that looks like the real object but has no database data until a method is invoked. JDBC has no proxy concept.",hint:"Why does calling getId() on a proxy not trigger a SELECT?",level:"expert",codeExample:`Book b = session.load(Book.class, id); // proxy
b.getTitle(); // now SQL`},{question:"Explain the concept of 'flush mode' in Hibernate (AUTO, COMMIT, MANUAL). JDBC has no equivalent.",shortAnswer:"Flush mode determines when Hibernate synchronizes the persistence context with the database. JDBC executes each statement immediately unless you explicitly batch.",explanation:"AUTO flushes before queries; COMMIT flushes only at transaction commit; MANUAL requires explicit flush(). This contrasts with JDBC where each insert/update is sent immediately.",hint:"What happens when you query after an UPDATE but before commit?",level:"expert",codeExample:"session.setHibernateFlushMode(FlushMode.COMMIT);"},{question:"How does Hibernate's @DynamicInsert and @DynamicUpdate affect performance compared to JDBC?",shortAnswer:"They generate SQL that includes only changed columns, reducing network traffic and preserving defaults. JDBC can achieve similar with dynamic SQL building.",explanation:"By default, Hibernate includes all columns in UPDATE/INSERT. Dynamic* annotations generate column lists at runtime. JDBC gives you full control but at the cost of manual string building.",hint:"Useful when you have large tables with many nullable columns and default values.",level:"expert",codeExample:`@DynamicUpdate
@Entity
public class User { ... }`},{question:"What are the benefits of using Spring Data JPA over raw Hibernate or JDBC?",shortAnswer:"Spring Data JPA provides repository abstraction, automatic query derivation, and pagination, reducing boilerplate even further than Hibernate alone.",explanation:"With JDBC you write all DAO code. With Hibernate you write some. With Spring Data JPA you often write only an interface. It builds on Hibernate but adds method name parsing and query by example.",hint:"What method name would you write to find by last name and age?",level:"expert",codeExample:`interface StudentRepo extends JpaRepository<Student, Long> {
    List<Student> findByLastNameAndAgeGreaterThan(String lastName, int age);
}`},{question:"How do you handle multi-tenancy in Hibernate vs JDBC?",shortAnswer:"Hibernate supports schema, database, or discriminator-based multi-tenancy. JDBC would require manually switching connections or including tenant filters in every query.",explanation:"Hibernate can intercept connection to set tenant ID via @TenantId or schema switching. JDBC forces you to handle tenant isolation at the connection or query level, which is error-prone.",hint:"Think of SaaS applications where each customer's data is isolated.",level:"expert",codeExample:'<property name="hibernate.multiTenancy">SCHEMA</property>'},{question:"Last question: In terms of debugging and performance tuning, which approach (JDBC vs ORM) is easier for a beginner?",shortAnswer:"JDBC is easier for understanding SQL, but ORM hides complexity, making debugging harder initially.",explanation:"With JDBC, you see every SQL, every mapping. With Hibernate, issues like N+1 queries, LazyInitializationException, or proxy serialization are non-obvious. However, for simple CRUD, ORM is faster to develop.",hint:"What would you prefer when you need to analyze an unexpected slow query?",level:"expert",codeExample:`// Enable SQL logging in Hibernate
<property name="hibernate.show_sql">true</property>
<property name="hibernate.format_sql">true</property>`}],k=()=>{const[n,x]=t.useState({intro:!1,comparison:!1,jdbcCode:!1,ormCode:!1,prosCons:!1,checklist:!1}),y=(o,r)=>{o.forEach(i=>{i.isIntersecting&&x(l=>({...l,[r]:!0}))})},a=(o,r)=>{if(!o.current)return;const i=new IntersectionObserver(l=>y(l,r),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return i.observe(o.current),i},d=t.useRef(null),h=t.useRef(null),m=t.useRef(null),p=t.useRef(null),u=t.useRef(null),g=t.useRef(null);return t.useEffect(()=>{const o=[a(d,"intro"),a(h,"comparison"),a(m,"jdbcCode"),a(p,"ormCode"),a(u,"prosCons"),a(g,"checklist")];return()=>o.forEach(r=>r&&r.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% {
        opacity: 0;
        transform: translateY(20px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes softGlow {
      0% {
        box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.3);
      }
      70% {
        box-shadow: 0 0 0 8px rgba(59, 130, 246, 0);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
      }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    .animate-softGlow {
      animation: softGlow 1.5s infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp {
        animation: none;
        opacity: 1;
        transform: translateY(0);
      }
      .animate-softGlow {
        animation: none;
      }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:s("text-center mb-16 transition-all duration-700 ease-out",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400",children:"ORM vs JDBC"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Bridging the gap between Object-Oriented Java and Relational Databases"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"🔍"})," Core Concept • Data Persistence • Java Ecosystem"]})]}),e.jsxs("div",{className:s("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📖"})," Understanding the Core"]}),e.jsxs("div",{className:"space-y-4 text-gray-700 dark:text-gray-300",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-blue-600 dark:text-blue-400",children:"JDBC (Java Database Connectivity)"})," is the low-level API that allows Java applications to execute SQL statements. It requires manual handling of connections, statements, result sets, and SQL injection risks. Each database interaction involves boilerplate code and manual mapping between database rows and Java objects."]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-green-600 dark:text-green-400",children:"ORM (Object-Relational Mapping)"})," like Hibernate abstracts away the SQL layer. You work with plain Java objects (Entities), and the ORM framework generates optimized SQL, manages connections, and maps results automatically. This reduces boilerplate by ~70% and makes the code more maintainable."]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border-l-4 border-blue-500 mt-4",children:e.jsx("p",{className:"italic",children:"✨ Real-world analogy: JDBC is like assembling furniture with individual screws and a manual; ORM is like buying pre-assembled smart furniture that auto-adjusts to your room."})})]})]}),e.jsxs("div",{ref:h,className:s("mb-16",n.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-6 text-center",children:"Visual Flow Comparison"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group",children:[e.jsx("h3",{className:"text-xl font-bold text-center mb-3 text-red-600 dark:text-red-400",children:"JDBC Approach"}),e.jsxs("svg",{viewBox:"0 0 320 300",className:"w-full h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"80",height:"40",rx:"8",fill:"#3b82f6",className:"group-hover:fill-blue-400 transition-colors"}),e.jsx("text",{x:"50",y:"35",textAnchor:"middle",fill:"white",fontSize:"12",children:"Java App"}),e.jsx("path",{d:"M90 30 L120 30",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowJDBC)"}),e.jsx("rect",{x:"125",y:"10",width:"100",height:"40",rx:"8",fill:"#ef4444",className:"group-hover:fill-red-400 transition-colors"}),e.jsx("text",{x:"175",y:"35",textAnchor:"middle",fill:"white",fontSize:"11",children:"SQL String"}),e.jsx("path",{d:"M225 30 L255 30",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowJDBC)"}),e.jsx("rect",{x:"260",y:"10",width:"50",height:"40",rx:"8",fill:"#f59e0b",className:"group-hover:fill-amber-400 transition-colors"}),e.jsx("text",{x:"285",y:"35",textAnchor:"middle",fill:"white",fontSize:"10",children:"DB"}),e.jsx("path",{d:"M285 50 L285 90",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowJDBC)"}),e.jsx("rect",{x:"230",y:"95",width:"110",height:"40",rx:"8",fill:"#8b5cf6",className:"group-hover:fill-violet-400 transition-colors"}),e.jsx("text",{x:"285",y:"120",textAnchor:"middle",fill:"white",fontSize:"11",children:"ResultSet"}),e.jsx("path",{d:"M230 115 L200 115",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowJDBC)"}),e.jsx("rect",{x:"60",y:"95",width:"135",height:"40",rx:"8",fill:"#ec489a",className:"group-hover:fill-pink-400 transition-colors"}),e.jsx("text",{x:"128",y:"120",textAnchor:"middle",fill:"white",fontSize:"10",children:"Manual Mapping"}),e.jsx("path",{d:"M60 115 L30 115 L30 70",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowJDBC)",fill:"none"}),e.jsx("rect",{x:"10",y:"160",width:"80",height:"40",rx:"8",fill:"#3b82f6",className:"group-hover:fill-blue-400 transition-colors"}),e.jsx("text",{x:"50",y:"185",textAnchor:"middle",fill:"white",fontSize:"12",children:"Java Object"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowJDBC",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#94a3b8"})})}),e.jsx("text",{x:"160",y:"200",textAnchor:"middle",fill:"#ef4444",fontSize:"11",className:"font-mono",children:"⚠️ Boilerplate + SQL Errors"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group",children:[e.jsx("h3",{className:"text-xl font-bold text-center mb-3 text-green-600 dark:text-green-400",children:"ORM (Hibernate)"}),e.jsxs("svg",{viewBox:"0 0 320 270",className:"w-full h-auto",children:[e.jsx("rect",{x:"10",y:"10",width:"80",height:"40",rx:"8",fill:"#3b82f6",className:"group-hover:fill-blue-400 transition-colors"}),e.jsx("text",{x:"50",y:"35",textAnchor:"middle",fill:"white",fontSize:"12",children:"Java Entity"}),e.jsx("path",{d:"M90 30 L130 30",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowORM)"}),e.jsx("rect",{x:"135",y:"10",width:"100",height:"40",rx:"8",fill:"#10b981",className:"group-hover:fill-emerald-400 transition-colors"}),e.jsx("text",{x:"185",y:"35",textAnchor:"middle",fill:"white",fontSize:"11",children:"Session / EM"}),e.jsx("path",{d:"M235 30 L270 30",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowORM)"}),e.jsx("rect",{x:"275",y:"10",width:"40",height:"40",rx:"8",fill:"#f59e0b"}),e.jsx("text",{x:"295",y:"35",textAnchor:"middle",fill:"white",fontSize:"10",children:"DB"}),e.jsx("path",{d:"M295 50 L295 100",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowORM)"}),e.jsx("rect",{x:"230",y:"105",width:"130",height:"40",rx:"8",fill:"#8b5cf6",className:"group-hover:fill-violet-400 transition-colors"}),e.jsx("text",{x:"295",y:"130",textAnchor:"middle",fill:"white",fontSize:"11",children:"Auto-Mapping"}),e.jsx("path",{d:"M230 125 L190 125",stroke:"#10b981",strokeWidth:"2",markerEnd:"url(#arrowORM)"}),e.jsx("rect",{x:"60",y:"105",width:"125",height:"40",rx:"8",fill:"#10b981",className:"group-hover:fill-emerald-400 transition-colors"}),e.jsx("text",{x:"123",y:"130",textAnchor:"middle",fill:"white",fontSize:"11",children:"Java Object"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowORM",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#10b981"})})}),e.jsx("text",{x:"150",y:"195",textAnchor:"middle",fill:"#10b981",fontSize:"12",className:"font-mono animate-softGlow",children:"✨ Productivity + Type Safety"})]})]})]})]}),e.jsxs("div",{className:"space-y-12",children:[e.jsxs("div",{ref:m,className:s("transition-all duration-500",n.jdbcCode?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:"💻 Traditional JDBC Example"}),e.jsx(c,{fileModule:S,title:"JdbcExample.java - Manual mapping & resource handling",highlightLines:[12,13,14,18,19,20]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"⬆️ Observe the boilerplate: DriverManager, try-catch-finally, manual iteration over ResultSet."})]}),e.jsxs("div",{ref:p,className:s("transition-all duration-500",n.ormCode?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:"✨ Hibernate ORM Example"}),e.jsx(c,{fileModule:j,title:"HibernateOrmExample.java - Clean, focused on business logic",highlightLines:[10,11,12]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"⬆️ No SQL strings, automatic dirty checking, and built-in caching."})]})]}),e.jsxs("div",{ref:u,className:s("grid md:grid-cols-2 gap-6 my-16",n.prosCons?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800 transition-all hover:shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold text-green-700 dark:text-green-300 mb-3",children:"✅ ORM Advantages"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Reduces boilerplate by 70-80%"}),e.jsx("li",{children:"Object-oriented thinking, not relational"}),e.jsx("li",{children:"Automatic query generation & caching"}),e.jsx("li",{children:"Lazy loading, connection pooling"}),e.jsx("li",{children:"Database vendor independence"})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800 transition-all hover:shadow-lg",children:[e.jsx("h3",{className:"text-xl font-bold text-red-700 dark:text-red-300 mb-3",children:"❌ JDBC Pain Points"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"Manual SQL & result set mapping"}),e.jsx("li",{children:"Boilerplate (Connection, Statement, ResultSet)"}),e.jsx("li",{children:"SQL injection risk (if not using PreparedStatement)"}),e.jsx("li",{children:"No built-in caching"}),e.jsx("li",{children:"Verbose error handling"})]})]})]}),e.jsxs("div",{className:s("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",n.prosCons?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Start with JDBC"})," to understand the underlying layers, then adopt ORM for productivity."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("strong",{children:"JPA annotations"})," (like @Entity) for portable ORM mapping across providers (Hibernate, EclipseLink)."]}),e.jsx("li",{children:"🔹 For complex reports, sometimes fallback to native JDBC queries inside ORM – hybrid approach works!"}),e.jsxs("li",{children:["🔹 Enable ",e.jsx("strong",{children:"show_sql"})," in Hibernate to inspect generated SQL."]}),e.jsx("li",{children:"🔹 In microservices, ORM still helps; but for very high throughput, consider jOOQ or plain JDBC with caching."})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"❌ Thinking ORM is always faster – it adds overhead; complex queries need tuning."}),e.jsx("li",{children:"❌ Forgetting to close resources in JDBC leading to connection leaks."}),e.jsx("li",{children:"❌ Not understanding the N+1 query problem in ORM."}),e.jsx("li",{children:"❌ Using ORM without understanding underlying SQL, causing performance disasters."}),e.jsx("li",{children:"❌ Mixing JDBC and ORM transactions without care."})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-blue-600 dark:text-blue-400 font-semibold",children:"✅ Mini Checklist: Before using ORM, ensure you understand JDBC basics. After ORM, learn to optimize lazy loading & caching."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["If you were to build a school management system for ",e.jsx("strong",{children:"Barrackpore High School"}),` with entities like Student, Teacher, Subject – would you write 300 lines of JDBC or use Hibernate entities? What's easier to maintain when adding a new "Attendance" feature?`]})]}),e.jsx(v,{title:"ORM vs JDBC - Expert FAQs",questions:E}),e.jsx("div",{className:"mt-12",children:e.jsx(w,{note:"🚀 ORM vs JDBC is not a war – it's about context. I've seen many professionals over-engineer ORM for tiny CRUD projects and under-engineer with raw JDBC for complex object graphs. Start with JDBC for deep understanding, then let Hibernate take the wheel. Remember, even Hibernate uses JDBC under the hood! Also, always name your entities meaningfully like 'Student' not 'Entity1' – future-you will thank."})})]})]})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),N=`<?xml version="1.0" encoding="UTF-8"?>\r
<!DOCTYPE hibernate-configuration PUBLIC\r
        "-//Hibernate/Hibernate Configuration DTD 3.0//EN"\r
        "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">\r
<hibernate-configuration>\r
    <session-factory>\r
        <!-- Database connection settings -->\r
        <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>\r
        <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/school_db</property>\r
        <property name="hibernate.connection.username">root</property>\r
        <property name="hibernate.connection.password">password</property>\r
\r
        <!-- Connection pool -->\r
        <property name="hibernate.c3p0.max_size">20</property>\r
        <property name="hibernate.c3p0.min_size">5</property>\r
\r
        <!-- SQL dialect -->\r
        <property name="hibernate.dialect">org.hibernate.dialect.MySQL8Dialect</property>\r
\r
        <!-- Show SQL -->\r
        <property name="hibernate.show_sql">true</property>\r
        <property name="hibernate.format_sql">true</property>\r
\r
        <!-- Schema auto generation -->\r
        <property name="hibernate.hbm2ddl.auto">update</property>\r
\r
        <!-- Entity mapping -->\r
        <mapping class="com.school.model.Student"/>\r
    </session-factory>\r
</hibernate-configuration>`,C=`// SessionFactoryExample.java\r
// Demonstrates creating SessionFactory (once per application)\r
\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
\r
public class SessionFactoryExample {\r
    private static SessionFactory sessionFactory;\r
\r
    // Static initializer - thread-safe, runs once when class loads\r
    static {\r
        try {\r
            sessionFactory = new Configuration()\r
                    .configure("hibernate.cfg.xml")   // loads XML configuration\r
                    .buildSessionFactory();\r
        } catch (Throwable ex) {\r
            System.err.println("Initial SessionFactory creation failed." + ex);\r
            throw new ExceptionInInitializerError(ex);\r
        }\r
    }\r
\r
    public static SessionFactory getSessionFactory() {\r
        return sessionFactory;\r
    }\r
\r
    public static void shutdown() {\r
        if (sessionFactory != null) {\r
            sessionFactory.close();  // close all connections\r
        }\r
    }\r
}`,D=`// SessionMethodsExample.java\r
// Shows typical session usage: open, transaction, CRUD, close\r
\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.Transaction;\r
\r
public class SessionMethodsExample {\r
    public void demoSession() {\r
        SessionFactory factory = SessionFactoryExample.getSessionFactory();\r
        Session session = null;\r
        Transaction tx = null;\r
        try {\r
            // 1. Open session\r
            session = factory.openSession();\r
            // 2. Begin transaction\r
            tx = session.beginTransaction();\r
\r
            // 3. Perform operations\r
            Student student = new Student("Swadeep", "Barrackpore");\r
            session.save(student);                 // INSERT\r
            Student found = session.get(Student.class, 1L); // SELECT by PK\r
            found.setCity("Shyamnagar");           // UPDATE on flush\r
            session.delete(found);                 // DELETE\r
\r
            // 4. Commit transaction (flushes changes to DB)\r
            tx.commit();\r
        } catch (Exception e) {\r
            if (tx != null) tx.rollback();\r
            e.printStackTrace();\r
        } finally {\r
            // 5. Close session (returns connection to pool)\r
            if (session != null && session.isOpen()) {\r
                session.close();\r
            }\r
        }\r
    }\r
}`,A=[{question:"What is the difference between SessionFactory and Session in Hibernate?",shortAnswer:"SessionFactory is heavyweight, thread-safe, created once; Session is lightweight, per unit of work, thread-unsafe.",explanation:"SessionFactory holds configuration, mapping metadata, and connection pool. Session represents a single database conversation and contains first-level cache. You obtain a Session from SessionFactory.",hint:"Think of SessionFactory as a factory that produces Sessions, like a car factory producing cars.",level:"moderate",codeExample:`SessionFactory factory = new Configuration().configure().buildSessionFactory();
Session session = factory.openSession();`},{question:"Explain the role of the Transaction interface in Hibernate. What happens if you forget to call commit()?",shortAnswer:"Transaction defines atomic unit of work. Without commit(), changes are not persisted and will be rolled back when session closes.",explanation:"Transaction.begin() starts a JDBC/JTA transaction. commit() flushes changes and ends transaction. If you forget commit(), all modifications are lost (rollback). Use try-catch-finally to ensure commit or rollback.",hint:"Try modifying an object inside a session without transaction – no UPDATE is issued.",level:"moderate",codeExample:`Transaction tx = session.beginTransaction();
session.save(obj);
tx.commit(); // If missing, no INSERT`},{question:"Is SessionFactory thread-safe? What about Session?",shortAnswer:"SessionFactory is thread-safe (can be shared across threads). Session is NOT thread-safe and should be used only within one thread.",explanation:"SessionFactory is immutable after creation, so multiple threads can safely call openSession(). Session has mutable state (first-level cache, persistence context) and concurrent access leads to exceptions.",hint:"Never store a Session in a static field or use it across HTTP requests in a web app.",level:"moderate",codeExample:`// Correct: one factory, session per thread
Session session = factory.openSession();
// Wrong: shared session between threads`},{question:"What is the purpose of the Configuration object?",shortAnswer:"Configuration loads mapping metadata (annotations/XML) and builds SessionFactory.",explanation:"It parses hibernate.cfg.xml, reads properties, and collects entity classes. After configuration, buildSessionFactory() creates the immutable SessionFactory. Since 5.x, you can also use BootstrapServiceRegistryBuilder.",hint:"You can also configure programmatically without XML.",level:"moderate",codeExample:`Configuration cfg = new Configuration();
cfg.addAnnotatedClass(Student.class);
cfg.setProperty("hibernate.connection.url", "...");`},{question:"What does the openSession() vs getCurrentSession() do?",shortAnswer:"openSession() always creates a new Session. getCurrentSession() returns the session bound to the current thread or transaction context (requires configuration).",explanation:"getCurrentSession() is used with thread-bound or JTA-bound sessions; you don't need to manually close it. openSession() requires explicit closing. Modern JPA uses EntityManager which is similar.",hint:"In Spring, @Transactional uses getCurrentSession() style automatically.",level:"expert",codeExample:`<property name="hibernate.current_session_context_class">thread</property>
Session session = factory.getCurrentSession();`},{question:"What is the first-level cache? Which component manages it?",shortAnswer:"First-level cache is a session-scoped cache that stores entities retrieved during the session. Managed by the Session object.",explanation:"When you get an object by ID within the same session, Hibernate returns the cached instance without querying DB. It ensures repeatable reads and reduces SQL traffic.",hint:"Fetch the same entity twice – see how many SQL queries appear.",level:"moderate",codeExample:`Session s = factory.openSession();
Book b1 = s.get(Book.class, 1L); // SQL
Book b2 = s.get(Book.class, 1L); // from cache, no SQL`},{question:"What is a StatelessSession and when would you use it?",shortAnswer:"StatelessSession is a command-oriented API without first-level cache, dirty checking, or lazy loading. Used for batch processing or large datasets.",explanation:"It doesn't track changes, so every operation hits the DB. Much lower memory footprint. Useful for bulk insert/update and when you don't need persistence context features.",hint:"If you are inserting 10,000 rows, StatelessSession can be much faster.",level:"expert",codeExample:`StatelessSession ss = factory.openStatelessSession();
Transaction tx = ss.beginTransaction();
ss.insert(student); // directly inserts
tx.commit();
ss.close();`},{question:"Explain the difference between evict(), clear(), and flush() on Session.",shortAnswer:"evict() removes a single object from cache, clear() removes all, flush() synchronizes cache with DB but doesn't clear.",explanation:"flush() executes SQL to update DB, but objects remain in cache. evict() removes one object – future gets will query DB. clear() removes all objects. Use flush+clear for batch processing.",hint:"Try evict() after update but before commit – update might still be sent if flush mode is AUTO.",level:"expert",codeExample:`session.flush(); // send SQL
session.evict(student); // remove student from cache
session.clear(); // remove all`},{question:"How does Hibernate handle connection pooling out of the box?",shortAnswer:"Historically uses built-in pooling (deprecated), but recommends c3p0, HikariCP, or Apache DBCP via configuration.",explanation:"Set hibernate.c3p0.* properties or hibernate.hikari.* to enable pooling. Without pooling, every Session.openSession() may create a new physical connection.",hint:"Check logs for 'HikariCP' if you've configured it.",level:"moderate",codeExample:'<property name="hibernate.c3p0.max_size">20</property>'},{question:"What is the purpose of hibernate.dialect property?",shortAnswer:"Dialect tells Hibernate which SQL dialect to generate for specific database (e.g., MySQL, PostgreSQL, Oracle).",explanation:"Different databases have different SQL syntax (e.g., LIMIT vs ROWNUM, sequences vs identity). Dialect translates Hibernate operations into database-specific SQL.",hint:"If you switch from MySQL to Oracle without changing dialect, pagination queries may fail.",level:"moderate",codeExample:'<property name="hibernate.dialect">org.hibernate.dialect.PostgreSQLDialect</property>'},{question:"What is the difference between Session.load() and Session.get() regarding exceptions?",shortAnswer:"get() returns null if entity not found; load() throws ObjectNotFoundException when accessed (or immediately if using Hibernate 5+ with proxy).",explanation:"get() hits the database immediately. load() returns a proxy that may throw exception when you first access a property (except identifier). Use load() when you know the entity exists.",hint:"If you try load() with non-existent ID and never access any property, no exception? Test it.",level:"expert",codeExample:`Book b = session.load(Book.class, 999L); // no immediate DB call
String title = b.getTitle(); // throws ObjectNotFoundException if not exists`},{question:"What is the role of the Interceptor interface?",shortAnswer:"Interceptor allows you to intercept calls to the session (save, update, delete, load) for cross-cutting concerns like auditing or logging.",explanation:"You can implement Interceptor and pass to sessionFactory.openSession(interceptor). Methods like onSave(), onFlushDirty(), etc. Called before certain operations.",hint:"Used to implement soft deletes or set 'last_updated' timestamps automatically.",level:"expert",codeExample:"Session session = sessionFactory.openSession(new AuditInterceptor());"},{question:"How can you access the JDBC Connection from a Hibernate Session?",shortAnswer:"Use Session.doWork(Work) or Session.doReturningWork(ReturningWork) to execute native JDBC code within the session's connection.",explanation:"This allows running custom SQL or stored procedures while still participating in the same transaction. Also unwrap(Connection.class) may work with certain configurations.",hint:"Be careful not to close the connection manually – Hibernate manages it.",level:"expert",codeExample:`session.doWork(connection → {
    PreparedStatement st = connection.prepareStatement("...");
    st.execute();
});`},{question:"What is the difference between Hibernate's JPA EntityManager and Session?",shortAnswer:"Session is Hibernate's native API; EntityManager is the JPA standard API. Session has extra methods (evict, save, etc.) not in JPA.",explanation:"EntityManager is the JPA equivalent of Session. Use Hibernate's Session when you need Hibernate-specific features; otherwise use EntityManager for portability.",hint:"Spring Data JPA uses EntityManager under the hood.",level:"moderate",codeExample:"Session session = entityManager.unwrap(Session.class);"},{question:"What happens to the first-level cache when session.clear() is called?",shortAnswer:"All objects in the session cache become detached and any unflushed changes are lost (they are not written to DB).",explanation:"clear() removes all entities from the persistence context. If you had pending changes not flushed, they are forgotten. Use clear() after a batch operation to free memory.",hint:"Call flush() before clear() to save pending changes.",level:"expert",codeExample:`session.save(entity); // not flushed
session.clear(); // entity becomes detached, no INSERT`},{question:"What is the purpose of sessionFactory.getCache()?",shortAnswer:"It provides access to second-level cache management operations such as evicting entities, collections, or entire regions.",explanation:"Second-level cache is shared across sessions. getCache() lets you programmatically clear cached data without restarting the application.",hint:"Useful when you know some data has changed externally (e.g., via bulk SQL).",level:"expert",codeExample:"sessionFactory.getCache().evictEntity(Student.class, 1L);"},{question:"Explain the concept of 'session per request' pattern in web applications.",shortAnswer:"Open a session at the beginning of an HTTP request and close it at the end, usually via a filter or interceptor.",explanation:"This pattern ties session lifetime to request scope, avoiding LazyInitializationException when rendering views. However, it can cause N+1 queries if not careful.",hint:"Spring's OpenSessionInViewFilter implements this pattern.",level:"expert",codeExample:"// Filter: open session → process request → close session"},{question:"What are the differences between Hibernate 5 and 6 architecture?",shortAnswer:"Hibernate 6 introduces a new SQM (Semantic Query Model) layer, improved bootstrapping, and better Jakarta Persistence alignment.",explanation:"Hibernate 6 moved to a new query parser and reworked the SessionFactory building process. Dialects are more modular. For most users, architecture is similar but internally changed.",hint:"Check if you can upgrade without changing code – Hibernate 6 requires jakarta.* packages.",level:"expert",codeExample:"// Bootstrapping in Hibernate 6: new BootstrapServiceRegistryBuilder()"},{question:"How do you configure Hibernate programmatically without XML?",shortAnswer:"Use Configuration class or ServiceRegistryBuilder to set properties and add annotated classes.",explanation:"You can bypass hibernate.cfg.xml entirely by setting all properties via setProperty() and adding mapping resources or annotated classes.",hint:"Useful for test environments where you don't want external files.",level:"moderate",codeExample:`Configuration cfg = new Configuration();
cfg.setProperty("hibernate.connection.url", "jdbc:h2:mem:test");
cfg.addAnnotatedClass(MyEntity.class);
SessionFactory sf = cfg.buildSessionFactory();`},{question:"What is the purpose of the hbm2ddl.auto property in relation to architecture?",shortAnswer:"It controls automatic schema generation: validate, update, create, create-drop.",explanation:"This tool is part of Hibernate's tooling layer. In development, 'update' adds missing tables/columns. In production, 'validate' checks schema compatibility.",hint:"Never use 'create-drop' in production – data loss!",level:"moderate",codeExample:'<property name="hibernate.hbm2ddl.auto">validate</property>'},{question:"Can you have multiple SessionFactory instances in one JVM?",shortAnswer:"Yes, typically one per database or per configuration. But each is heavy, so only if needed.",explanation:"For multiple databases, you'd have separate configurations and SessionFactory instances. Use them as singletons per database.",hint:"Think of microservices sharing a JVM – unlikely, but possible.",level:"expert",codeExample:`SessionFactory sf1 = forDb1();
SessionFactory sf2 = forDb2();`},{question:"What is the default flush mode and how does it affect query execution?",shortAnswer:"Default is AUTO, which flushes before any query that might be affected by pending changes.",explanation:"Hibernate tries to avoid stale reads by flushing before queries if the pending changes might affect the result. COMMIT mode only flushes at commit time.",hint:"In AUTO, calling createQuery() may trigger an unexpected flush.",level:"expert",codeExample:"session.setFlushMode(FlushMode.COMMIT); // no flush before queries"},{question:"What is the lifecycle of a Session? Open → ... → Close. What operations are illegal after close?",shortAnswer:"After close, any operation using the session throws IllegalStateException. You cannot fetch, update, or refresh entities.",explanation:"Closed session cannot be reused. Any lazily loaded associations after close cause LazyInitializationException.",hint:"Always check session.isOpen() before using.",level:"moderate",codeExample:`session.close();
session.save(obj); // throws exception`},{question:"How does the JDBC connection acquisition work within the Session architecture?",shortAnswer:"Session lazily acquires a JDBC connection when needed (first DB operation), then releases it after transaction commit or when closed (depending on configuration).",explanation:"Hibernate uses a borrowing pattern: session.openSession() does not immediately get a connection. The connection is borrowed from the pool when the session needs to execute SQL.",hint:"Enable connection logging to see when connections are actually opened.",level:"expert",codeExample:`Session s = factory.openSession(); // no connection yet
s.save(obj); // connection borrowed now`},{question:"What is the purpose of the 'session.replicate()' method?",shortAnswer:"replicate() allows copying an entity from another source (e.g., another database) while preserving its ID and version.",explanation:"Useful for data import, replication, or cache warming. It overrides Hibernate's normal ID generation and version checking.",hint:"Be careful with duplicate primary keys.",level:"expert",codeExample:"session.replicate(studentFromOtherDb, ReplicationMode.EXCEPTION);"},{question:"What is the benefit of using @Immutable entities?",shortAnswer:"Hibernate optimizes immutable entities by skipping dirty checking and some cache locking.",explanation:"Marking an entity as @Immutable tells Hibernate that the entity never changes. Updates will throw an exception. This improves performance for read-only data.",hint:"Use for lookup tables like Country or State.",level:"moderate",codeExample:`@Immutable
@Entity
public class Country { ... }`},{question:"How does Hibernate's multi-tenancy architecture differ from single-tenant?",shortAnswer:"Multi-tenancy requires a tenant identifier to separate data; Hibernate supports database, schema, or discriminator strategies.",explanation:"Instead of one SessionFactory per tenant, you can use one SessionFactory configured with a MultiTenantConnectionProvider. This adds a tenant ID to each session.",hint:"SaaS apps with shared database but isolated schemas use 'schema' strategy.",level:"expert",codeExample:'Session session = factory.withOptions().tenantIdentifier("tenant1").openSession();'},{question:"What is the difference between Hibernate's 'native' and 'flushed' batch sizes?",shortAnswer:"hibernate.jdbc.batch_size controls statement batching; hibernate.batch_versioned_data controls versioned batches.",explanation:"Batch size determines how many statements are grouped in a single JDBC batch. Versioned data batching is for optimistic locking rows.",hint:"Set batch size to 20-50 for optimal performance.",level:"expert",codeExample:'<property name="hibernate.jdbc.batch_size">20</property>'},{question:"Explain the architecture behind Hibernate's event system.",shortAnswer:"Event system uses listeners (e.g., PreInsertEventListener) that can hook into session operations to add custom behavior.",explanation:"Events are fired before/after operations like save, update, delete, load. You can implement listeners and register them in the configuration.",hint:"Useful for creating audit logs without cluttering business code.",level:"expert",codeExample:`Configuration cfg = new Configuration();
cfg.getEventListeners().setPreInsertEventListeners(new PreInsertEventListener[]{...});`},{question:"Finally: What is the overall architectural benefit of Hibernate over plain JDBC?",shortAnswer:"Hibernate provides a persistence layer that abstracts boilerplate, caching, and object mapping, letting developers focus on business logic.",explanation:"The architecture separates concerns: mapping metadata, session management, transaction demarcation, and query generation. This leads to cleaner, more maintainable code, especially for complex object graphs.",hint:"Think about the long-term cost of maintaining thousands of lines of manual JDBC mapping code.",level:"moderate",codeExample:`// Hibernate: 2 lines for CRUD
session.save(student);
// JDBC: ~20 lines with try-catch and mapping`}],T=()=>{const[n,x]=t.useState({intro:!1,architecture:!1,coreComponents:!1,lifecycle:!1,codeExample:!1,checklist:!1}),y=(o,r)=>{o.forEach(i=>{i.isIntersecting&&x(l=>({...l,[r]:!0}))})},a=(o,r)=>{if(!o.current)return;const i=new IntersectionObserver(l=>y(l,r),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return i.observe(o.current),i},d=t.useRef(null),h=t.useRef(null),m=t.useRef(null),p=t.useRef(null),u=t.useRef(null),g=t.useRef(null);return t.useEffect(()=>{const o=[a(d,"intro"),a(h,"architecture"),a(m,"coreComponents"),a(p,"lifecycle"),a(u,"codeExample"),a(g,"checklist")];return()=>o.forEach(r=>r&&r.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% {
        opacity: 0;
        transform: translateY(20px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes softPulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    .animate-softPulse {
      animation: softPulse 0.6s ease-in-out;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp, .animate-softPulse {
        animation: none;
        opacity: 1;
        transform: none;
      }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:s("text-center mb-16 transition-all duration-700 ease-out",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400",children:"Hibernate Architecture"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Understanding the core layers and components of Hibernate"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"🏗️"})," Session • SessionFactory • Transaction • Query"]})]}),e.jsxs("div",{ref:h,className:s("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",n.architecture?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📐"})," Hibernate’s Architectural Layers"]}),e.jsx("p",{className:"mb-4",children:"Hibernate sits between your Java application and the relational database. It provides a high-level object persistence service. The architecture is layered to separate concerns and allow configuration flexibility."}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 text-center mt-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl transition-all hover:scale-105",children:[e.jsx("div",{className:"text-3xl mb-2",children:"☕"}),e.jsx("h3",{className:"font-bold",children:"Application Layer"}),e.jsx("p",{className:"text-sm",children:"Your Java entities and business logic"})]}),e.jsxs("div",{className:"bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl transition-all hover:scale-105",children:[e.jsx("div",{className:"text-3xl mb-2",children:"🔌"}),e.jsx("h3",{className:"font-bold",children:"Hibernate Core"}),e.jsx("p",{className:"text-sm",children:"SessionFactory, Session, Transaction, Query"})]}),e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl transition-all hover:scale-105",children:[e.jsx("div",{className:"text-3xl mb-2",children:"🗄️"}),e.jsx("h3",{className:"font-bold",children:"Database Layer"}),e.jsx("p",{className:"text-sm",children:"JDBC, connection pool, actual DB"})]})]})]}),e.jsxs("div",{ref:m,className:s("mb-16",n.coreComponents?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-6 text-center",children:"Core Components & Flow"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:shadow-2xl group",children:[e.jsxs("svg",{viewBox:"0 0 800 500",className:"w-full h-auto",children:[e.jsx("rect",{x:"280",y:"20",width:"240",height:"50",rx:"10",fill:"#3b82f6",className:"group-hover:fill-blue-500 transition-colors"}),e.jsx("text",{x:"400",y:"50",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Java Application"}),e.jsx("path",{d:"M400 70 L400 110",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"280",y:"110",width:"240",height:"50",rx:"10",fill:"#10b981",className:"group-hover:fill-emerald-500 transition-colors"}),e.jsx("text",{x:"400",y:"140",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"SessionFactory"}),e.jsx("text",{x:"400",y:"155",textAnchor:"middle",fill:"#e2e8f0",fontSize:"10",children:"(Thread-safe, created once)"}),e.jsx("path",{d:"M400 160 L400 200",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"280",y:"200",width:"240",height:"50",rx:"10",fill:"#f59e0b",className:"group-hover:fill-amber-500 transition-colors"}),e.jsx("text",{x:"400",y:"230",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"Session"}),e.jsx("text",{x:"400",y:"245",textAnchor:"middle",fill:"#fef3c7",fontSize:"10",children:"(lightweight, per request/unit of work)"}),e.jsx("path",{d:"M280 225 L180 225 L180 260",stroke:"#94a3b8",strokeWidth:"2",fill:"none",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"80",y:"260",width:"200",height:"45",rx:"8",fill:"#8b5cf6",className:"group-hover:fill-violet-500 transition-colors"}),e.jsx("text",{x:"180",y:"287",textAnchor:"middle",fill:"white",fontSize:"13",children:"Transaction"}),e.jsx("path",{d:"M520 225 L620 225 L620 260",stroke:"#94a3b8",strokeWidth:"2",fill:"none",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"520",y:"260",width:"200",height:"45",rx:"8",fill:"#ec489a",className:"group-hover:fill-pink-500 transition-colors"}),e.jsx("text",{x:"620",y:"287",textAnchor:"middle",fill:"white",fontSize:"13",children:"Query (HQL/Criteria)"}),e.jsx("path",{d:"M400 250 L400 340",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"280",y:"340",width:"240",height:"50",rx:"10",fill:"#ef4444",className:"group-hover:fill-red-500 transition-colors"}),e.jsx("text",{x:"400",y:"370",textAnchor:"middle",fill:"white",fontSize:"14",fontWeight:"bold",children:"JDBC / Connection Pool"}),e.jsx("path",{d:"M400 390 L400 440",stroke:"#94a3b8",strokeWidth:"2",markerEnd:"url(#arrowArch)"}),e.jsx("rect",{x:"300",y:"440",width:"200",height:"45",rx:"10",fill:"#6b7280"}),e.jsx("text",{x:"400",y:"468",textAnchor:"middle",fill:"white",fontSize:"14",children:"Database"}),e.jsx("defs",{children:e.jsx("marker",{id:"arrowArch",markerWidth:"8",markerHeight:"8",refX:"6",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 Z",fill:"#94a3b8"})})})]}),e.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 mt-3",children:"Hibernate uses SessionFactory → Session → Transaction/Query → JDBC → Database"})]})]}),e.jsxs("div",{ref:p,className:s("grid md:grid-cols-2 gap-6 mb-16",n.lifecycle?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsxs("div",{className:"bg-slate-50 dark:bg-gray-800/60 p-5 rounded-xl border-l-4 border-blue-500 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold text-blue-600 dark:text-blue-400",children:"SessionFactory"}),e.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:"A heavyweight, thread-safe object created once per database. It holds configuration, mapping metadata, and connection pool. Used to obtain Session instances."}),e.jsx("div",{className:"mt-3 text-sm font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded",children:"sessionFactory = new Configuration().configure().buildSessionFactory();"})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-gray-800/60 p-5 rounded-xl border-l-4 border-emerald-500 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-600 dark:text-emerald-400",children:"Session"}),e.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:"Lightweight, thread-unsafe. Represents a single unit of work with the database. Wraps a JDBC connection. Provides CRUD methods and a first-level cache."}),e.jsx("div",{className:"mt-3 text-sm font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded",children:"Session session = sessionFactory.openSession();"})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-gray-800/60 p-5 rounded-xl border-l-4 border-amber-500 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold text-amber-600 dark:text-amber-400",children:"Transaction"}),e.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:"Abstracts JDBC/JTA transactions. begin(), commit(), rollback(). All database operations should be wrapped in a transaction for data integrity."}),e.jsx("div",{className:"mt-3 text-sm font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded",children:"Transaction tx = session.beginTransaction();"})]}),e.jsxs("div",{className:"bg-slate-50 dark:bg-gray-800/60 p-5 rounded-xl border-l-4 border-pink-500 hover:shadow-md transition-all",children:[e.jsx("h3",{className:"text-xl font-bold text-pink-600 dark:text-pink-400",children:"Query / Criteria"}),e.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:"HQL, Native SQL, or Criteria API to retrieve data. Provides pagination, named parameters, and result transformation."}),e.jsx("div",{className:"mt-3 text-sm font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded",children:'Query q = session.createQuery("from Student");'})]})]}),e.jsxs("div",{ref:u,className:s("space-y-8 mb-16",n.codeExample?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold",children:"📄 Configuration & Code Walkthrough"}),e.jsx(c,{fileModule:N,title:"hibernate.cfg.xml (Configuration File)",highlightLines:[6,7,8,9]}),e.jsx(c,{fileModule:C,title:"SessionFactoryExample.java - Creating SessionFactory",highlightLines:[8,9,10]}),e.jsx(c,{fileModule:D,title:"SessionMethodsExample.java - Typical Session Operations",highlightLines:[12,13,14,15,16,17]})]}),e.jsxs("div",{className:s("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",n.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"SessionFactory is expensive to create"})," – make it a singleton (e.g., static initializer or Spring bean)."]}),e.jsxs("li",{children:["🔹 Always close sessions in a ",e.jsx("code",{children:"finally"})," block or use try-with-resources (if Session implements AutoCloseable)."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"session.get()"})," vs ",e.jsx("code",{children:"session.load()"})," wisely: ",e.jsx("code",{children:"load()"})," returns proxy, ",e.jsx("code",{children:"get()"})," hits DB immediately."]}),e.jsxs("li",{children:["🔹 For bulk updates, consider ",e.jsx("code",{children:"StatelessSession"})," to bypass first-level cache."]}),e.jsx("li",{children:"🔹 Keep transaction boundaries as short as possible to avoid long-held locks."})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"❌ Creating a SessionFactory per request → heavy memory/performance waste."}),e.jsx("li",{children:"❌ Not beginning a transaction before modifying objects → no data written."}),e.jsx("li",{children:"❌ Forgetting to commit transaction → data lost (rollback)."}),e.jsx("li",{children:"❌ Keeping a Session open for too long → connection pool exhaustion."}),e.jsx("li",{children:"❌ Using the same Session across multiple threads → unpredictable errors."})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-blue-600 dark:text-blue-400 font-semibold",children:"✅ Mini Checklist: Understand each component’s lifecycle. Always open Session inside a try-catch-finally and close it. Use a single SessionFactory per DB."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["If you were building a web app for ",e.jsx("strong",{children:"Ichapur High School"})," where 5000 users log in simultaneously, how many SessionFactory instances would you create? How many Sessions per request? What happens if you forget to close a Session after rendering a page?"]})]}),e.jsx(v,{title:"Hibernate Architecture - Expert FAQs",questions:A}),e.jsx("div",{className:"mt-12",children:e.jsx(w,{note:"🏛️ Hibernate's architecture is like a well-organized library. SessionFactory is the main building (built once), Session is a librarian helping with one task at a time, Transaction is the log book, and Query is the search engine. Students often confuse Session with SessionFactory – remember: heavy singleton vs lightweight per use. Also, show them how to enable SQL logging to see the generated queries – that demystifies the magic!"})})]})]})},te=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),I=`// StudentAnnotation.java\r
package com.school.model;\r
\r
import javax.persistence.*;\r
\r
@Entity\r
@Table(name = "students")\r
public class Student {\r
    @Id\r
    @GeneratedValue(strategy = GenerationType.IDENTITY)\r
    @Column(name = "student_id")\r
    private Long id;\r
    \r
    @Column(name = "full_name", length = 100, nullable = false)\r
    private String name;\r
    \r
    @Column(name = "city")\r
    private String city;\r
    \r
    @Column(name = "age")\r
    private int age;\r
    \r
    // Constructors, getters, setters...\r
    public Student() {}\r
    public Student(String name, String city) {\r
        this.name = name;\r
        this.city = city;\r
    }\r
    // getters and setters omitted for brevity\r
}`,L=`// XmlBasedExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
\r
public class XmlBasedExample {\r
    public static void main(String[] args) {\r
        // Load configuration from hibernate.cfg.xml\r
        Configuration cfg = new Configuration();\r
        cfg.configure("hibernate.cfg.xml");  // looks in classpath root\r
        \r
        // Build SessionFactory (XML mappings are automatically read via <mapping resource> entries)\r
        SessionFactory factory = cfg.buildSessionFactory();\r
        \r
        Session session = factory.openSession();\r
        session.beginTransaction();\r
        \r
        // Use the entity mapped via XML (Student.hbm.xml)\r
        Student student = new Student("Tuhina Das", "Ichapur");\r
        session.save(student);   // INSERT using XML mapping\r
        \r
        session.getTransaction().commit();\r
        session.close();\r
        factory.close();\r
    }\r
}`,q=`// AnnotationBasedExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import com.school.model.Student;  // annotated class\r
\r
public class AnnotationBasedExample {\r
    public static void main(String[] args) {\r
        Configuration cfg = new Configuration();\r
        cfg.configure("hibernate.cfg.xml");\r
        // Add annotated class (or via <mapping class="..."/> in cfg.xml)\r
        cfg.addAnnotatedClass(Student.class);\r
        \r
        SessionFactory factory = cfg.buildSessionFactory();\r
        Session session = factory.openSession();\r
        session.beginTransaction();\r
        \r
        Student student = new Student("Abhronila Sen", "Naihati");\r
        session.save(student);   // INSERT using annotation metadata\r
        \r
        session.getTransaction().commit();\r
        session.close();\r
        factory.close();\r
    }\r
}`,M=[{question:"What are the two main types of configuration files in Hibernate?",shortAnswer:"hibernate.cfg.xml (main settings) and .hbm.xml files (entity mappings).",explanation:"hibernate.cfg.xml defines database connection, dialect, pooling, etc. .hbm.xml files map Java classes to database tables. Alternatively, annotations replace .hbm.xml.",hint:"Think of the main config file as the 'db.properties' and mapping files as the 'schema description'.",level:"moderate",codeExample:"hibernate.cfg.xml contains <session-factory>; Student.hbm.xml contains <class> mapping."},{question:"How do you specify which entity classes to map when using annotations?",shortAnswer:'Via <mapping class="FullClassName"/> in hibernate.cfg.xml or cfg.addAnnotatedClass(Class.class) programmatically.',explanation:"Hibernate needs to know which annotated classes to scan. Without adding them, you get MappingException. In JPA, persistence.xml can list classes or use <exclude-unlisted-classes> false.",hint:"Check if you've registered all entities, especially newly added ones.",level:"moderate",codeExample:'<mapping class="com.school.model.Student"/>'},{question:"What is the purpose of the hibernate.dialect property?",shortAnswer:"It tells Hibernate the SQL dialect of the database to generate appropriate SQL.",explanation:"Different databases have different SQL syntax (e.g., pagination, sequences). Dialect adapts Hibernate's generated SQL to the target database.",hint:"Without dialect, you might get syntax errors when using database-specific features.",level:"moderate",codeExample:'<property name="hibernate.dialect">org.hibernate.dialect.PostgreSQLDialect</property>'},{question:"Can you mix XML mappings and annotations in the same entity?",shortAnswer:"Yes, but XML mapping overrides annotations if both define the same property. It's not recommended for clarity.",explanation:"Hibernate allows both, but the configuration becomes messy. Choose one approach per project or module. XML can override annotations for specific fields if needed.",hint:"Avoid mixing unless you have a legacy reason.",level:"expert",codeExample:"// Annotated class with additional XML mapping for a different table name – not typical."},{question:"What is the default location for hibernate.cfg.xml?",shortAnswer:"The root of the classpath (e.g., src/main/resources).",explanation:'When you call new Configuration().configure() without parameters, it looks for hibernate.cfg.xml in the root. You can specify a different path with configure("path/to/file.xml").',hint:"Maven/Gradle projects keep it under src/main/resources.",level:"basic",codeExample:'Configuration cfg = new Configuration().configure("my-hibernate.cfg.xml");'},{question:"Explain the difference between hibernate.show_sql and hibernate.format_sql.",shortAnswer:"show_sql prints SQL statements to console; format_sql pretty-prints them with line breaks and indentation.",explanation:"Both are logging aids. format_sql requires show_sql or logging configuration. They don't affect execution, only appearance.",hint:"Use both during development to read generated queries easily.",level:"basic",codeExample:`<property name="hibernate.show_sql">true</property>
<property name="hibernate.format_sql">true</property>`},{question:"What is the role of the <generator> class inside the <id> element?",shortAnswer:"It defines the primary key generation strategy (e.g., identity, sequence, uuid, assigned).",explanation:"Different databases support different key generation methods. 'identity' uses auto-increment, 'sequence' uses database sequences, 'assigned' means the application sets the ID.",hint:"For MySQL, use identity; for PostgreSQL, use sequence; for distributed systems, use uuid.",level:"moderate",codeExample:'<generator class="identity"/>'},{question:"How do you map a Java enum using annotations?",shortAnswer:"Use @Enumerated(EnumType.STRING) to store name or EnumType.ORDINAL to store index.",explanation:"By default Hibernate stores ordinal (0,1,2...). It's fragile (if enum order changes). STRING is safer but uses more storage. You can also write a custom UserType.",hint:"Prefer STRING for stability, unless database storage is critical.",level:"moderate",codeExample:`@Enumerated(EnumType.STRING)
private Grade grade;`},{question:"What is the purpose of hibernate.hbm2ddl.auto and what are its options?",shortAnswer:"It automates schema generation: validate, update, create, create-drop.",explanation:"validate: checks schema matches mappings; update: adds missing tables/columns; create: drops and recreates schema; create-drop: like create but drops on SessionFactory close.",hint:"Never use create or create-drop in production; use validate or none.",level:"moderate",codeExample:'<property name="hibernate.hbm2ddl.auto">update</property>'},{question:"How can you tell Hibernate to map a class without annotations or XML mapping?",shortAnswer:"Use programmatic mapping via Configuration.addAnnotatedClass() or addClass() (deprecated). Or use JPA's persistence.xml with <class> elements.",explanation:"Explicit addition is safest; auto-scanning may be unreliable in some environments. Spring Boot uses @EntityScan to find entities.",hint:"When in doubt, add explicitly.",level:"expert",codeExample:"cfg.addAnnotatedClass(Student.class);"},{question:'What is the difference between @Column(name="...") and @AttributeOverride?',shortAnswer:"@Column overrides a column name for a basic attribute; @AttributeOverride overrides a column from an embedded component (or mapped superclass).",explanation:"Use @AttributeOverride when you embed an @Embeddable and want to change column names for its fields.",hint:"If you're using @Embedded, you need @AttributeOverrides.",level:"expert",codeExample:`@Embedded
@AttributeOverride(name="street", column=@Column(name="home_street"))
private Address homeAddress;`},{question:"How do you set connection pool properties in hibernate.cfg.xml?",shortAnswer:"Use properties prefixed with 'hibernate.c3p0.' for c3p0 or 'hibernate.hikari.' for HikariCP.",explanation:"Example: hibernate.c3p0.max_size=20, hibernate.c3p0.timeout=300. You also need the corresponding pool jar in classpath.",hint:"HikariCP is generally faster; c3p0 is older but still used.",level:"moderate",codeExample:'<property name="hibernate.c3p0.max_size">20</property>'},{question:"Can you have multiple <session-factory> definitions in one XML?",shortAnswer:"No, hibernate.cfg.xml allows only one <session-factory> per file. Use separate files for separate databases.",explanation:"If you need to connect to multiple databases, create multiple Configuration objects with different config files.",hint:"Each database gets its own SessionFactory.",level:"moderate",codeExample:`Configuration cfg1 = new Configuration().configure("db1.cfg.xml");
Configuration cfg2 = new Configuration().configure("db2.cfg.xml");`},{question:"What is the purpose of the hibernate.default_schema property?",shortAnswer:"It sets the default schema name for all database objects (tables, sequences) not explicitly specified.",explanation:"Useful when the database uses schemas to separate tenants or modules. Saves adding schema attribute to every @Table annotation.",hint:"If your tables are in 'school_schema', set default_schema to avoid repeating.",level:"advanced",codeExample:'<property name="hibernate.default_schema">school_schema</property>'},{question:"How do you map a Java Date or Calendar with annotations?",shortAnswer:"Use @Temporal(TemporalType.DATE, TIME, or TIMESTAMP) to specify SQL type.",explanation:"java.util.Date can represent date, time, or timestamp. @Temporal clarifies which SQL type Hibernate should use. For Java 8 time (LocalDate), no @Temporal needed.",hint:"Prefer Java 8 time API (LocalDate, LocalDateTime) to avoid Temporal confusion.",level:"moderate",codeExample:`@Temporal(TemporalType.DATE)
private Date birthDate;`},{question:"What is the alternative to hibernate.cfg.xml in Spring Boot?",shortAnswer:"Spring Boot uses application.properties or application.yml to configure JPA/Hibernate properties.",explanation:"Properties like spring.datasource.url, spring.jpa.show-sql, spring.jpa.hibernate.ddl-auto. No separate hibernate.cfg.xml required unless you want to override.",hint:"Spring Boot auto-configures EntityManagerFactory based on these properties.",level:"expert",codeExample:"spring.jpa.properties.hibernate.format_sql=true"},{question:"Explain the <import> tag in hibernate.cfg.xml.",shortAnswer:'<import resource="..."/> allows including external configuration fragments.',explanation:"Useful for modularizing configuration: separate database settings, mapping files lists, etc. Resolved relative to the main config file location.",hint:"Helps keep large configurations organized.",level:"advanced",codeExample:`<import resource="database-settings.xml"/>
<import resource="mappings/common-mappings.xml"/>`},{question:"What is the difference between hibernate.jdbc.fetch_size and hibernate.jdbc.batch_size?",shortAnswer:"fetch_size sets JDBC ResultSet fetch size (how many rows to pull at once), batch_size sets the number of statements batched for insert/update.",explanation:"fetch_size optimizes network round trips for large result sets; batch_size improves insert/update performance. Both are performance tuning parameters.",hint:"Start with batch_size=20, fetch_size=100 and adjust.",level:"expert",codeExample:'<property name="hibernate.jdbc.batch_size">20</property>'},{question:"How do you enable second-level caching in configuration?",shortAnswer:"Set hibernate.cache.use_second_level_cache=true and specify a cache provider (e.g., hibernate.cache.region.factory_class).",explanation:"Also need to annotate entities with @Cacheable and optionally @Cache(usage=...). Cache config can be in hibernate.cfg.xml or in persistence.xml.",hint:"Don't forget to add the cache provider library (e.g., Ehcache) to classpath.",level:"expert",codeExample:`<property name="hibernate.cache.use_second_level_cache">true</property>
<property name="hibernate.cache.region.factory_class">org.hibernate.cache.ehcache.EhCacheRegionFactory</property>`},{question:"What is the purpose of the hibernate.id.new_generator_mappings property?",shortAnswer:"It enables/disables the new ID generator mappings (JPA-compliant) for backward compatibility. Default is true in newer Hibernate versions.",explanation:"Old Hibernate versions had different generator behaviors. Setting to false reverts to legacy behavior. Most projects should keep it true.",hint:"If you notice ID generation behaving unexpectedly, check this flag.",level:"expert",codeExample:'<property name="hibernate.id.new_generator_mappings">true</property>'},{question:"How do you specify a custom naming strategy for table/column names in annotations?",shortAnswer:"Set hibernate.ejb.naming_strategy or ImplicitNamingStrategy/PhysicalNamingStrategy properties.",explanation:"PhysicalNamingStrategy translates logical names to physical table/column names (e.g., add prefix). ImplicitNamingStrategy defines how names are derived when not explicitly given.",hint:"Spring Boot's SpringPhysicalNamingStrategy uses snake_case by default.",level:"expert",codeExample:'<property name="hibernate.physical_naming_strategy">com.example.CustomPhysicalNamingStrategy</property>'}],B=()=>{const[n,x]=t.useState({intro:!1,xmlConfig:!1,annotations:!1,comparison:!1,codeExamples:!1,checklist:!1}),y=(o,r)=>{o.forEach(i=>{i.isIntersecting&&x(l=>({...l,[r]:!0}))})},a=(o,r)=>{if(!o.current)return;const i=new IntersectionObserver(l=>y(l,r),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return i.observe(o.current),i},d=t.useRef(null),h=t.useRef(null),m=t.useRef(null),p=t.useRef(null),u=t.useRef(null),g=t.useRef(null);return t.useEffect(()=>{const o=[a(d,"intro"),a(h,"xmlConfig"),a(m,"annotations"),a(p,"comparison"),a(u,"codeExamples"),a(g,"checklist")];return()=>o.forEach(r=>r&&r.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% {
        opacity: 0;
        transform: translateY(20px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp {
        animation: none;
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:s("text-center mb-16 transition-all duration-700 ease-out",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400",children:"Configuration (XML & Annotations)"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Two powerful ways to configure Hibernate mappings and settings"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"⚙️"})," XML · Annotations · hibernate.cfg.xml · @Entity"]})]}),e.jsxs("div",{ref:h,className:s("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",n.xmlConfig?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📜"})," Configuration Approaches"]}),e.jsx("p",{className:"mb-4",children:"Hibernate offers two complementary ways to configure persistence:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4",children:[e.jsxs("li",{children:[e.jsx("strong",{className:"text-purple-600",children:"XML Configuration"})," – Traditional, externalized, no need to recompile Java code when mapping changes. Includes ",e.jsx("code",{children:"hibernate.cfg.xml"})," (main settings) and ",e.jsx("code",{children:".hbm.xml"})," files (entity mappings)."]}),e.jsxs("li",{children:[e.jsx("strong",{className:"text-pink-600",children:"Annotation-based Configuration"})," – Modern, type-safe, uses JPA annotations (",e.jsx("code",{children:"@Entity"}),", ",e.jsx("code",{children:"@Table"}),", ",e.jsx("code",{children:"@Column"}),") directly in Java classes. Less external files, more intuitive."]})]}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl mt-4 border-l-4 border-amber-500",children:e.jsxs("p",{className:"italic",children:["💡 Real-world: Most new projects use annotations (JPA) + ",e.jsx("code",{children:"hibernate.cfg.xml"})," or ",e.jsx("code",{children:"application.properties"})," (Spring Boot). XML mappings are seen in legacy systems or when dynamic mapping generation is needed."]})})]}),e.jsxs("div",{ref:m,className:s("mb-16",n.annotations?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📁 XML Configuration (hibernate.cfg.xml & .hbm.xml)"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all",children:[e.jsx("div",{className:"bg-gray-800 text-white px-4 py-2 font-mono text-sm",children:"hibernate.cfg.xml"}),e.jsx("div",{className:"p-4 overflow-auto max-h-96",children:e.jsx("pre",{className:"text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap",children:`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
  "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
  "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">
<hibernate-configuration>
  <session-factory>
    <!-- DB connection ──→
    <property name="hibernate.connection.driver_class">com.mysql.cj.jdbc.Driver</property>
    <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/school_db</property>
    <property name="hibernate.connection.username">root</property>
    <property name="hibernate.connection.password">password</property>
    
    <!-- Dialect & SQL ──→
    <property name="hibernate.dialect">org.hibernate.dialect.MySQL8Dialect</property>
    <property name="hibernate.show_sql">true</property>
    
    <!-- Mapping files ──→
    <mapping resource="com/school/model/Student.hbm.xml"/>
  </session-factory>
</hibernate-configuration>`})})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all",children:[e.jsx("div",{className:"bg-gray-800 text-white px-4 py-2 font-mono text-sm",children:"Student.hbm.xml (XML mapping)"}),e.jsx("div",{className:"p-4 overflow-auto max-h-96",children:e.jsx("pre",{className:"text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap",children:`<?xml version="1.0"?>
<!DOCTYPE hibernate-mapping PUBLIC
  "-//Hibernate/Hibernate Mapping DTD 3.0//EN"
  "http://www.hibernate.org/dtd/hibernate-mapping-3.0.dtd">
<hibernate-mapping package="com.school.model">
  <class name="Student" table="students">
    <id name="id" column="student_id">
      <generator class="identity"/>
    </id>
    <property name="name" column="full_name" length="100"/>
    <property name="city" column="city"/>
  </class>
</hibernate-mapping>`})})]})]})]}),e.jsxs("div",{ref:p,className:s("mb-16",n.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🏷️ Annotation-based Configuration (JPA + Hibernate extensions)"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg",children:[e.jsx("p",{className:"mb-3",children:"Annotations are placed directly in entity classes. No separate mapping file needed."}),e.jsx(c,{fileModule:I,title:"Student.java (Annotated Entity)",highlightLines:[5,6,7,11,12,13]}),e.jsxs("p",{className:"mt-3 text-sm text-gray-600 dark:text-gray-400",children:["In ",e.jsx("code",{children:"hibernate.cfg.xml"}),", you would replace ",e.jsx("code",{children:'<mapping resource="..." />'})," with ",e.jsx("code",{children:'<mapping class="com.school.model.Student"/>'})," or use ",e.jsx("code",{children:"configuration.addAnnotatedClass(Student.class);"})," programmatically."]})]})]}),e.jsxs("div",{ref:u,className:s("space-y-8 mb-16",n.codeExamples?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold",children:"💻 Using Configurations in Code"}),e.jsx(c,{fileModule:L,title:"XmlBasedExample.java - Loading XML Configuration & Mapping",highlightLines:[7,8,9]}),e.jsx(c,{fileModule:q,title:"AnnotationBasedExample.java - Using Annotated Classes",highlightLines:[8,9,10]})]}),e.jsx("div",{className:"overflow-x-auto mb-12 bg-white dark:bg-gray-800 rounded-xl shadow-md",children:e.jsxs("table",{className:"min-w-full text-sm",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"py-3 px-4 text-left",children:"Aspect"}),e.jsx("th",{className:"py-3 px-4 text-left",children:"XML"}),e.jsx("th",{className:"py-3 px-4 text-left",children:"Annotations"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-600",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"Configuration location"}),e.jsx("td",{className:"py-2 px-4",children:"External .hbm.xml files"}),e.jsx("td",{className:"py-2 px-4",children:"Inside Java class (source code)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"Recompilation needed for mapping changes?"}),e.jsx("td",{className:"py-2 px-4",children:"No (only XML change)"}),e.jsx("td",{className:"py-2 px-4",children:"Yes (requires recompilation)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"Type safety"}),e.jsx("td",{className:"py-2 px-4",children:"Low (string-based property names)"}),e.jsx("td",{className:"py-2 px-4",children:"High (compile-time checks)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"Verbosity"}),e.jsx("td",{className:"py-2 px-4",children:"More lines per mapping"}),e.jsx("td",{className:"py-2 px-4",children:"Concise"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"JPA standard"}),e.jsx("td",{className:"py-2 px-4",children:"Limited (JPA uses orm.xml, not native Hibernate XML)"}),e.jsx("td",{className:"py-2 px-4",children:"Yes (JPA annotations are standard)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition",children:[e.jsx("td",{className:"py-2 px-4 font-medium",children:"Best for"}),e.jsx("td",{className:"py-2 px-4",children:"Legacy, dynamic mapping generation, non-Java devs editing mappings"}),e.jsx("td",{className:"py-2 px-4",children:"New projects, rapid development, type safety"})]})]})]})}),e.jsxs("div",{ref:g,className:s("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",n.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 Use ",e.jsx("strong",{children:"annotations for 90% of mappings"}),"; only fall back to XML if you need dynamic or conditional mapping."]}),e.jsxs("li",{children:["🔹 Keep ",e.jsx("code",{children:"hibernate.cfg.xml"})," minimal and use programmatic configuration for environment-specific settings (e.g., dev vs prod)."]}),e.jsxs("li",{children:["🔹 Enable ",e.jsx("code",{children:"hibernate.format_sql"})," and ",e.jsx("code",{children:"hibernate.use_sql_comments"})," for better debugging."]}),e.jsxs("li",{children:["🔹 For large projects, split ",e.jsx("code",{children:"hibernate.cfg.xml"})," into multiple files and import with ",e.jsx("code",{children:'<import resource="..." />'}),"."]}),e.jsx("li",{children:"🔹 When mixing annotations and XML, XML overrides annotations if both define the same mapping."})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ Forgetting to add ",e.jsx("code",{children:"<mapping>"})," entries for entity classes → MappingException."]}),e.jsxs("li",{children:["❌ Using both ",e.jsx("code",{children:"hibernate.cfg.xml"})," and ",e.jsx("code",{children:"hibernate.properties"})," – properties file is ignored if XML exists? Actually both are read, but XML overrides properties. Can cause confusion."]}),e.jsx("li",{children:"❌ Specifying wrong DTD version or missing DTD → parsing errors."}),e.jsx("li",{children:"❌ Putting annotations on getters instead of fields (or vice versa) inconsistently – Hibernate uses the access type of the first @Id."}),e.jsxs("li",{children:["❌ Not specifying ",e.jsx("code",{children:'@Column(name="...")'})," when column names differ → default column name is property name, may not match DB."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsxs("p",{className:"text-purple-600 dark:text-purple-400 font-semibold",children:["✅ Mini Checklist: Ensure your configuration file(s) are in the classpath. For annotations, add ",e.jsx("code",{children:'<mapping class="...">'})," or use ",e.jsx("code",{children:"addAnnotatedClass()"}),". For XML, verify the path to .hbm.xml is correct. Always test with a simple query first."]})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["If you are building a school management system for ",e.jsx("strong",{children:"Shyamnagar High School"}),", and the database column names are different from Java field names (e.g., ",e.jsx("code",{children:"student_name"})," vs ",e.jsx("code",{children:"name"}),"), how would you map them using annotations vs XML? Which approach would let the database admin change column names without recompiling the Java code?"]})]}),e.jsx(v,{title:"Hibernate Configuration (XML vs Annotations) FAQs",questions:M}),e.jsx("div",{className:"mt-12",children:e.jsx(w,{note:"🔧 I've seen students spend hours because they forgot to add the mapping entry to hibernate.cfg.xml. My rule: after adding a new entity, always double-check the configuration file. Also, start with annotations – they are the modern way and you'll write less ceremony. But understand XML because many legacy projects still use it. A pro tip: in Spring Boot, you rarely touch XML; it's all properties and @Entity. Yet, knowing both makes you versatile!"})})]})]})},ne=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),H=`// BasicEntity.java\r
package com.school.model;\r
\r
import javax.persistence.*;\r
\r
@Entity  // Marks this class as entity\r
@Table(name = "students")  // Optional: table name (defaults to "Student")\r
public class Student {\r
    @Id  // Primary key\r
    private Long id;\r
    \r
    private String name;\r
    private String city;\r
    \r
    // No-arg constructor (required)\r
    public Student() {}\r
    \r
    public Student(String name, String city) {\r
        this.name = name;\r
        this.city = city;\r
    }\r
    \r
    // getters and setters...\r
}`,U=`// ColumnMappings.java\r
package com.school.model;\r
\r
import javax.persistence.*;\r
\r
@Entity\r
@Table(name = "student_details")\r
public class StudentDetail {\r
    @Id\r
    @GeneratedValue(strategy = GenerationType.IDENTITY)\r
    private Long id;\r
    \r
    @Column(name = "full_name", length = 100, nullable = false)\r
    private String name;\r
    \r
    @Column(unique = true, length = 20)\r
    private String rollNumber;\r
    \r
    @Column(precision = 10, scale = 2)  // e.g., DECIMAL(10,2)\r
    private Double feeBalance;\r
    \r
    @Column(insertable = false, updatable = false)  // read-only column\r
    private String createdBySystem;\r
    \r
    // getters/setters omitted\r
}`,R=`// IdGeneration.java\r
import javax.persistence.*;\r
\r
@Entity\r
public class IdExample {\r
    // Strategy 1: IDENTITY (auto-increment)\r
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)\r
    private Long identityId;\r
    \r
    // Strategy 2: SEQUENCE (with custom generator)\r
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "my_seq")\r
    @SequenceGenerator(name = "my_seq", sequenceName = "student_seq", allocationSize = 50)\r
    private Long sequenceId;\r
    \r
    // Strategy 3: TABLE (portable but slower)\r
    @Id @GeneratedValue(strategy = GenerationType.TABLE, generator = "table_gen")\r
    @TableGenerator(name = "table_gen", table = "id_gen", pkColumnValue = "student")\r
    private Long tableId;\r
    \r
    // Strategy 4: AUTO (Hibernate chooses based on dialect)\r
    @Id @GeneratedValue(strategy = GenerationType.AUTO)\r
    private Long autoId;\r
    \r
    // Strategy 5: UUID\r
    @Id @GeneratedValue(generator = "uuid2")\r
    @GenericGenerator(name = "uuid2", strategy = "uuid2")\r
    private String uuidId;\r
    \r
    // Strategy 6: ASSIGNED (no generation)\r
    @Id\r
    private String email;\r
}`,J=`// EmbeddedExample.java\r
package com.school.model;\r
\r
import javax.persistence.*;\r
\r
// Embeddable – reusable component, no table\r
@Embeddable\r
public class Address {\r
    private String street;\r
    private String city;\r
    private String zipCode;\r
    // getters/setters...\r
}\r
\r
// Entity using embedded component\r
@Entity\r
public class Employee {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    @Embedded  // Columns: street, city, zipCode\r
    private Address homeAddress;\r
    \r
    @AttributeOverrides({  // Override column names for same embeddable type\r
        @AttributeOverride(name = "street", column = @Column(name = "office_street")),\r
        @AttributeOverride(name = "city", column = @Column(name = "office_city")),\r
        @AttributeOverride(name = "zipCode", column = @Column(name = "office_zip"))\r
    })\r
    @Embedded\r
    private Address officeAddress;\r
}`,O=`// TemporalExample.java\r
import javax.persistence.*;\r
import java.util.Date;\r
import java.time.LocalDate;\r
import java.time.LocalDateTime;\r
\r
@Entity\r
public class DateEntity {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    // Legacy Date with @Temporal\r
    @Temporal(TemporalType.DATE)      // SQL DATE\r
    private Date birthDate;\r
    \r
    @Temporal(TemporalType.TIME)      // SQL TIME\r
    private Date alarmTime;\r
    \r
    @Temporal(TemporalType.TIMESTAMP) // SQL TIMESTAMP\r
    private Date createdAt;\r
    \r
    // Java 8 Time API – no @Temporal needed\r
    private LocalDate joinDate;        // maps to DATE\r
    private LocalDateTime lastLogin;   // maps to TIMESTAMP\r
    // getters/setters...\r
}`,P=`// AccessStrategy.java\r
import javax.persistence.*;\r
\r
// Field access (default because @Id is on field)\r
@Entity\r
public class FieldAccessEntity {\r
    @Id\r
    private Long id;\r
    private String name;\r
    // getters/setters but Hibernate accesses fields directly\r
}\r
\r
// Property access (explicit with @Access)\r
@Entity\r
@Access(AccessType.PROPERTY)  // force property access for whole class\r
public class PropertyAccessEntity {\r
    private Long id;\r
    private String name;\r
    \r
    @Id\r
    public Long getId() { return id; }\r
    public void setId(Long id) { this.id = id; }\r
    // Hibernate uses getters/setters\r
}\r
\r
// Mixed access: override for specific field\r
@Entity\r
public class MixedAccessEntity {\r
    private Long id;\r
    private String name;\r
    \r
    @Id\r
    @Access(AccessType.PROPERTY)  // only id uses property access\r
    public Long getId() { return id; }\r
    public void setId(Long id) { this.id = id; }\r
    \r
    @Access(AccessType.FIELD)     // name uses field access\r
    private String name;\r
}`,F=[{question:"What is the purpose of @Entity annotation?",shortAnswer:"Marks a Java class as a persistent entity (maps to a database table).",explanation:"@Entity tells Hibernate that the class should be managed and its instances stored. Without it, the class is ignored. The table name defaults to the class name (first letter lowercase).",hint:"Try removing @Entity and see MappingException.",level:"basic",codeExample:`@Entity
public class Student { ... }`},{question:"How does Hibernate determine the primary key for an entity?",shortAnswer:"Using @Id annotation on a field or getter representing the primary key.",explanation:"The @Id field uniquely identifies each entity instance. It can be a natural key (e.g., email) or a surrogate key (auto-generated). You can also have composite primary keys with @IdClass or @EmbeddedId.",hint:"Every entity must have @Id, otherwise Hibernate won't know how to find rows.",level:"basic",codeExample:`@Id
private Long studentId;`},{question:"What are the differences between FIELD and PROPERTY access?",shortAnswer:"FIELD access reads/writes fields directly; PROPERTY access uses getters/setters.",explanation:"Access type is determined by placement of @Id. If @Id is on a field → field access; if on a getter → property access. Field access is simpler. Property access allows validation or transformation in getters/setters.",hint:"Mixed access is possible but rarely needed.",level:"moderate",codeExample:`// Field access
@Id private Long id;
// Property access
@Id public Long getId() { return id; }`},{question:"Explain the @GeneratedValue strategy 'SEQUENCE' vs 'IDENTITY'. When would you choose SEQUENCE?",shortAnswer:"IDENTITY uses auto-increment columns; SEQUENCE uses database sequences. Choose SEQUENCE for better batch insert performance and when using databases that support sequences (PostgreSQL, Oracle).",explanation:"IDENTITY causes Hibernate to execute INSERT right away to get the generated ID, disabling batching. SEQUENCE allows Hibernate to pre-allocate IDs in batch, improving bulk insert performance.",hint:"If you insert many rows in one transaction, SEQUENCE is faster.",level:"expert",codeExample:`@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq")
@SequenceGenerator(name="seq", allocationSize=50)`},{question:"What is the purpose of @Column(insertable=false, updatable=false)?",shortAnswer:"Makes the column read-only: Hibernate excludes it from INSERT and UPDATE statements.",explanation:"Useful for database-generated columns (e.g., created_date with DEFAULT CURRENT_TIMESTAMP, or last_updated triggers). The field is still readable.",hint:"This is different from @Transient (field not persistent at all).",level:"moderate",codeExample:`@Column(insertable = false, updatable = false)
private LocalDateTime createdAt;`},{question:"What is the difference between @Transient and transient Java keyword?",shortAnswer:"@Transient is JPA-specific and excludes the field from persistence; 'transient' is Java serialization keyword (ignored by Hibernate as well but not JPA standard).",explanation:"Use @Transient for fields that should not be stored in database, e.g., calculated fields. 'transient' also works in Hibernate but is not portable to other JPA providers.",hint:"For portability, always use @Transient.",level:"moderate",codeExample:`@Transient
private int ageCalculatedFromBirthDate;`},{question:"How do you map a composite primary key?",shortAnswer:"Two options: @IdClass (define separate key class) or @EmbeddedId (embed key class with @Embeddable).",explanation:"@EmbeddedId is more object-oriented (key is a single object). @IdClass maps multiple fields as IDs but requires duplicate field names. Both require implementing equals/hashCode.",hint:"Use @EmbeddedId for cleaner code.",level:"moderate",codeExample:`@Embeddable class OrderId { int orderNum; int customerId; }
@Entity
class Order { @EmbeddedId OrderId id; }`},{question:"What happens if you don't provide a no-arg constructor in an entity?",shortAnswer:"Hibernate will throw a runtime exception because it needs to instantiate the entity via reflection.",explanation:"Hibernate uses Class.newInstance() or constructors via reflection. The no-arg constructor can be private, but must exist. If you have a parameterized constructor, also add a no-arg one.",hint:"Always include protected or public default constructor.",level:"basic",codeExample:"protected Student() {} // required"},{question:"What is the purpose of @Lob annotation?",shortAnswer:"Marks large object (BLOB for binary, CLOB for character data).",explanation:"Maps to database BLOB (byte[]) or CLOB (String/char[]). Hibernate handles streaming automatically. Not recommended for very large files; use separate storage.",hint:"@Lob with String maps to CLOB; with byte[] maps to BLOB.",level:"moderate",codeExample:`@Lob
private String description; // CLOB
@Lob
private byte[] photo; // BLOB`},{question:"Can an entity extend a non-entity superclass?",shortAnswer:"Yes, but fields from superclass are not persisted unless the superclass is annotated @MappedSuperclass.",explanation:"If superclass has @MappedSuperclass, its fields are included in the entity table. Without it, fields are ignored by Hibernate.",hint:"Use @MappedSuperclass for common fields like id, createdAt, updatedAt.",level:"moderate",codeExample:`@MappedSuperclass
abstract class BaseEntity { @Id Long id; }
@Entity class User extends BaseEntity { }`},{question:"What is the default naming strategy for table and column names?",shortAnswer:"Table name = entity class name (first letter lowercase), column name = field name.",explanation:"You can override with @Table(name=...) and @Column(name=...). Hibernate's PhysicalNamingStrategy can apply global rules (e.g., snake_case).",hint:"If your database uses snake_case (e.g., student_name), use a naming strategy.",level:"basic",codeExample:`@Entity
@Table(name = "students")
public class Student {
    @Column(name = "full_name")
    private String name;
}`},{question:"How do you specify the schema for an entity?",shortAnswer:'Use schema attribute in @Table: @Table(schema = "school").',explanation:"If your database has multiple schemas, setting schema ensures Hibernate uses the correct one. Also can set hibernate.default_schema globally.",hint:"For multi-tenant SaaS, schema is often set programmatically.",level:"moderate",codeExample:'@Table(schema = "production", name = "students")'},{question:"What is the @Enumerated annotation and its two types?",shortAnswer:"@Enumerated maps Java enum to database column. Types: ORDINAL (stores index) and STRING (stores name).",explanation:"ORDINAL is fragile if enum order changes. STRING is safer but uses more storage. You can also create a custom AttributeConverter for more control.",hint:"Prefer STRING for stability, ORDINAL only if space is critical and enums never reorder.",level:"moderate",codeExample:`@Enumerated(EnumType.STRING)
private Grade grade;`},{question:"Explain the concept of 'derived property' mapping.",shortAnswer:"Derived properties are calculated from database columns and not stored. Use @Formula (Hibernate) or @Transient + custom getter.",explanation:'@Formula performs calculation in the database, e.g., @Formula("price * quantity") returns total. This is not JPA standard but Hibernate extension.',hint:"Derived properties are read-only and useful for computed values.",level:"expert",codeExample:`@Formula("salary * 0.1")
private double bonus;`},{question:"What is the @Access annotation used for?",shortAnswer:"@Access explicitly sets the access type (FIELD or PROPERTY) at class or field level.",explanation:"Useful when you want to mix access types: e.g., property access for most fields but field access for a specific lazy loaded one. Overrides the default access inferred from @Id placement.",hint:"Mixed access is advanced; keep it simple with single access type per entity.",level:"expert",codeExample:`@Access(AccessType.FIELD)
private String lazyField;`},{question:"How do you map a UUID as primary key?",shortAnswer:'Use @Id @GeneratedValue(generator = "uuid2") with @GenericGenerator(name="uuid2", strategy="uuid2").',explanation:"Hibernate generates RFC 4122 UUIDs. Column type should be BINARY(16) or UUID (depending on database). This is excellent for distributed systems.",hint:"Consider using UUID as binary for performance.",level:"expert",codeExample:`@Id @GeneratedValue(generator = "uuid2")
@GenericGenerator(name = "uuid2", strategy = "uuid2")
private UUID id;`},{question:"What is @Version annotation used for?",shortAnswer:"@Version enables optimistic locking by maintaining a version number or timestamp.",explanation:"Hibernate increments the version each time the entity is updated. If another transaction updated the same row, version mismatch causes OptimisticLockException. Prevents lost updates.",hint:"Always add @Version to entities that may be updated concurrently.",level:"expert",codeExample:`@Version
private int version;`},{question:"What is the difference between @Column(unique=true) and @UniqueConstraint?",shortAnswer:"@Column(unique=true) applies to a single column; @UniqueConstraint in @Table can apply to multiple columns (composite unique).",explanation:"Both are used for DDL generation. They don't enforce runtime constraints (database does). Use @UniqueConstraint for unique across columns: e.g., student_name and class_id together unique.",hint:"Check your database schema after generation to verify constraints.",level:"moderate",codeExample:'@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"firstName", "lastName"}))'},{question:"Can you map an entity to a view instead of a table?",shortAnswer:`Yes, treat the view like a table using @Table(name = "view_name"). But it's read-only unless the view is updatable.`,explanation:"Hibernate doesn't differentiate. Use @Immutable or set updatable=false for columns. Native updates may fail if view is not updatable.",hint:"Make entity read-only by annotating @Immutable.",level:"expert",codeExample:`@Entity @Table(name = "student_summary_view")
@Immutable
public class StudentSummary { ... }`},{question:"What is the purpose of @DynamicInsert and @DynamicUpdate?",shortAnswer:"Generate INSERT/UPDATE statements that include only changed (non-null) columns, not all columns.",explanation:"By default Hibernate includes all columns in INSERT/UPDATE even if unchanged. Dynamic versions generate SQL at runtime with only the columns that are set. Useful for large tables with many columns, but adds overhead.",hint:"Use when you have a table with many columns and only update a few at a time.",level:"expert",codeExample:`@DynamicInsert
@DynamicUpdate
@Entity
public class LargeTable { ... }`},{question:"How do you map a Java 8 Optional field?",shortAnswer:"Hibernate does not directly support java.util.Optional as a field type. Use the value directly or implement a UserType.",explanation:"Optional is intended for return types, not persistent fields. Map the underlying value (maybe null) and wrap in Optional in getter.",hint:"Never persist Optional directly; convert to/from nullable.",level:"expert",codeExample:`private String middleName; // nullable
public Optional<String> getMiddleName() { return Optional.ofNullable(middleName); }`}],Q=()=>{const[n,x]=t.useState({intro:!1,annotations:!1,columnMapping:!1,idGen:!1,embedded:!1,temporal:!1,checklist:!1}),y=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(f=>({...f,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(f=>y(f,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=t.useRef(null),h=t.useRef(null),m=t.useRef(null),p=t.useRef(null),u=t.useRef(null),g=t.useRef(null),b=t.useRef(null);return t.useEffect(()=>{const r=[a(d,"intro"),a(h,"annotations"),a(m,"columnMapping"),a(p,"idGen"),a(u,"embedded"),a(g,"temporal"),a(b,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% {
        opacity: 0;
        transform: translateY(20px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp {
        animation: none;
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:s("text-center mb-16 transition-all duration-700 ease-out",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400",children:"Entity Mapping"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Transforming Java objects into database tables – the heart of ORM"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"🗺️"})," @Entity · @Table · @Id · @GeneratedValue · @Column"]})]}),e.jsxs("div",{ref:h,className:s("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",n.annotations?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🧩"})," What is Entity Mapping?"]}),e.jsxs("p",{className:"mb-3",children:["Entity mapping is the process of linking a Java class (the entity) to a database table, and its fields to table columns. In Hibernate (and JPA), this is done using ",e.jsx("strong",{children:"annotations"})," (modern) or XML (legacy)."]}),e.jsx("p",{className:"mb-3",children:"The entity represents a persistent object: it has an identity (primary key), can be loaded, saved, updated, and deleted. Hibernate manages the mapping – you work with objects, not SQL."}),e.jsx("div",{className:"bg-green-50 dark:bg-green-900/20 p-4 rounded-xl mt-3 border-l-4 border-green-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: In a school system, a ",e.jsx("code",{children:"Student"})," entity maps to the ",e.jsx("code",{children:"students"})," table. Swadeep's record in Java becomes a row in the database. No manual SQL needed."]})})]}),e.jsxs("div",{ref:m,className:s("mb-16",n.columnMapping?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🏷️ Basic Entity Mapping"}),e.jsx(c,{fileModule:H,title:"Student.java - Minimal Entity Mapping",highlightLines:[3,4,5,9,10,12,13]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["⬆️ ",e.jsx("code",{children:"@Entity"})," marks the class; ",e.jsx("code",{children:"@Id"})," defines the primary key. Table name defaults to class name (Student → student)."]})]}),e.jsxs("div",{ref:p,className:s("mb-16",n.idGen?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📝 Customizing Column Mapping (@Column)"}),e.jsx(c,{fileModule:U,title:"StudentDetail.java - Using @Column attributes",highlightLines:[11,12,13,14,15,16,17,18]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"name"}),e.jsx("p",{className:"text-sm",children:"Database column name (default = field name)"})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"nullable / unique"}),e.jsx("p",{className:"text-sm",children:"NOT NULL / UNIQUE constraints (schema generation)"})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded-lg",children:[e.jsx("h4",{className:"font-bold",children:"length / precision / scale"}),e.jsx("p",{className:"text-sm",children:"For VARCHAR(255) or DECIMAL(10,2)"})]})]})]}),e.jsxs("div",{ref:u,className:s("mb-16",n.embedded?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🔑 Primary Key Generation (@Id, @GeneratedValue)"}),e.jsx(c,{fileModule:R,title:"IdGenerationExample.java - All Generation Strategies",highlightLines:[7,8,9,10,11,12,13,14,15]}),e.jsx("div",{className:"overflow-x-auto mt-4",children:e.jsxs("table",{className:"min-w-full text-sm bg-white dark:bg-gray-800 rounded-lg overflow-hidden",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-2 text-left",children:"Strategy"}),e.jsx("th",{className:"p-2 text-left",children:"Description"}),e.jsx("th",{className:"p-2 text-left",children:"Best for"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-600",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-2",children:"IDENTITY"}),e.jsx("td",{children:"Auto-increment column (MySQL, SQL Server)"}),e.jsx("td",{children:"Simple, single-database apps"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-2",children:"SEQUENCE"}),e.jsx("td",{children:"Database sequence (PostgreSQL, Oracle)"}),e.jsx("td",{children:"High concurrency, batch inserts"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-2",children:"TABLE"}),e.jsx("td",{children:"Simulates sequence using a separate table"}),e.jsx("td",{children:"Portability across databases (but slower)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-2",children:"UUID / AUTO"}),e.jsx("td",{children:"Let Hibernate pick (UUID or identity/sequence)"}),e.jsx("td",{children:"Distributed systems or when database agnostic"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-2",children:"ASSIGNED"}),e.jsx("td",{children:"Application assigns ID (no generation)"}),e.jsx("td",{children:"Natural keys like email/username"})]})]})]})})]}),e.jsxs("div",{ref:g,className:s("mb-16",n.temporal?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🧩 Embedded Objects (@Embeddable / @Embedded)"}),e.jsx("p",{className:"mb-3",children:"Reuse common fields across multiple entities without creating a separate table."}),e.jsx(c,{fileModule:J,title:"Address.java (Embeddable) & Employee.java (usage)",highlightLines:[3,4,5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["⬆️ The ",e.jsx("code",{children:"Address"})," fields become columns in the ",e.jsx("code",{children:"Employee"})," table (e.g., ",e.jsx("code",{children:"street"}),", ",e.jsx("code",{children:"city"}),")."]})]}),e.jsxs("div",{className:s("mb-16",n.temporal?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"⏰ Temporal (Date/Time) Mapping"}),e.jsx(c,{fileModule:O,title:"DateEntity.java - @Temporal and Java 8 Time API",highlightLines:[9,10,11,12,13,14,15,16,17,18]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["💡 ",e.jsx("strong",{children:"Best practice:"})," Use Java 8 ",e.jsx("code",{children:"LocalDate"}),", ",e.jsx("code",{children:"LocalDateTime"}),", ",e.jsx("code",{children:"Instant"})," – no ",e.jsx("code",{children:"@Temporal"})," needed, and they handle timezone better."]})]}),e.jsxs("div",{className:s("mb-16",n.temporal?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"🎯 Access Strategy: Field vs Property"}),e.jsx(c,{fileModule:P,title:"AccessStrategyDemo.java - @Access annotation",highlightLines:[5,6,7,8,9,10,11,12,13]}),e.jsxs("div",{className:"mt-3 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg",children:[e.jsx("p",{children:e.jsx("strong",{children:"Rules:"})}),e.jsxs("ul",{className:"list-disc list-inside",children:[e.jsxs("li",{children:["If you place ",e.jsx("code",{children:"@Id"})," on a field → field access (Hibernate reads/writes fields directly)."]}),e.jsxs("li",{children:["If you place ",e.jsx("code",{children:"@Id"})," on a getter → property access (Hibernate uses getters/setters)."]}),e.jsxs("li",{children:["Mixed access (e.g., some fields private, some getters) requires ",e.jsx("code",{children:"@Access"})," at class/field level."]})]}),e.jsx("p",{className:"mt-2 italic",children:"💡 Most projects use field access (simpler, less boilerplate). Use property access when you need custom logic inside getters/setters."})]})]}),e.jsxs("div",{ref:b,className:s("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",n.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.8s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 Always provide a ",e.jsx("strong",{children:"no-arg constructor"})," (Hibernate uses it for proxy creation)."]}),e.jsxs("li",{children:["🔹 Override ",e.jsx("code",{children:"equals()"})," and ",e.jsx("code",{children:"hashCode()"})," using the database identifier (or business key in transient state)."]}),e.jsxs("li",{children:["🔹 For ",e.jsx("code",{children:"@GeneratedValue(strategy = SEQUENCE)"}),", consider ",e.jsx("code",{children:"@SequenceGenerator"})," to customize sequence name and allocation size."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"@DynamicInsert"})," and ",e.jsx("code",{children:"@DynamicUpdate"})," only when you have many columns and partial updates matter; otherwise they add overhead."]}),e.jsxs("li",{children:["🔹 For large text fields, use ",e.jsx("code",{children:"@Lob"})," (CLOB) – maps to TEXT or CLOB database type."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ Forgetting ",e.jsx("code",{children:"@Entity"})," → Hibernate ignores the class, no table created."]}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"@Id"})," on a field but also having setters that break identity contract."]}),e.jsxs("li",{children:["❌ Mutable fields in ",e.jsx("code",{children:"equals/hashCode"})," (e.g., using name) – can break Set/HashMap behavior."]}),e.jsxs("li",{children:["❌ Not specifying ",e.jsx("code",{children:"@Column(insertable=false, updatable=false)"})," for derived or read-only columns."]}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"Date"})," without ",e.jsx("code",{children:"@Temporal"})," – Hibernate defaults to TIMESTAMP, perhaps not what you want."]}),e.jsxs("li",{children:["❌ Using primitive types like ",e.jsx("code",{children:"int"})," for nullable columns – use ",e.jsx("code",{children:"Integer"})," to represent null."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-blue-600 dark:text-blue-400 font-semibold",children:"✅ Mini Checklist: Every entity needs @Entity, @Id, a no-arg constructor. Decide access type (field/property). Map columns explicitly if names differ. Choose ID generation strategy wisely."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["You are designing a library system for ",e.jsx("strong",{children:"Barrackpore Public Library"}),". The table ",e.jsx("code",{children:"books"})," has columns: ",e.jsx("code",{children:"book_id"})," (auto-increment), ",e.jsx("code",{children:"title"})," (max 200), ",e.jsx("code",{children:"isbn"})," (unique, nullable), ",e.jsx("code",{children:"published_date"})," (DATE). How would you map this entity? Which ID generation? Which ",e.jsx("code",{children:"@Column"})," attributes?"]})]}),e.jsx(v,{title:"Entity Mapping - Expert FAQs",questions:F}),e.jsx("div",{className:"mt-12",children:e.jsx(w,{note:"📚 Entity mapping is the first step students often mess up. I tell them: 'An entity is just a Java class that looks like a table.' Always start by drawing the table schema on paper, then map field-by-field. And never skip @Id – Hibernate needs a primary key to track objects. For Barrackpore School's student records, try mapping Student with roll number as @Id – that's a natural key. But be careful: natural keys can change; often a synthetic ID is safer."})})]})]})},ae=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),W=`// CreateExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.Transaction;\r
import org.hibernate.cfg.Configuration;\r
\r
public class CreateExample {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        \r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        \r
        // Create new entity\r
        Student student = new Student("Swadeep Sarkar", "Barrackpore");\r
        \r
        // Save (INSERT)\r
        Long generatedId = (Long) session.save(student);  // returns generated ID\r
        // Or JPA style: session.persist(student); // returns void\r
        \r
        tx.commit();\r
        System.out.println("Student saved with ID: " + generatedId);\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,_=`// ReadExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
\r
public class ReadExample {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // Method 1: get() - immediate SQL, returns null if not found\r
        Student student = session.get(Student.class, 1L);\r
        if (student != null) {\r
            System.out.println("Found: " + student.getName());\r
        }\r
        \r
        // Method 2: load() - returns proxy, lazy loading\r
        Student proxy = session.load(Student.class, 1L);\r
        System.out.println("Proxy ID: " + proxy.getId()); // no SELECT\r
        System.out.println("Proxy name: " + proxy.getName()); // SELECT now\r
        \r
        // Method 3: HQL query\r
        List<Student> students = session.createQuery("from Student", Student.class).list();\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,z=`// UpdateExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.Transaction;\r
import org.hibernate.cfg.Configuration;\r
\r
public class UpdateExample {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        \r
        // Method 1: Dirty checking (for managed entity)\r
        Student student = session.get(Student.class, 1L);\r
        student.setCity("Shyamnagar");  // Auto UPDATE on flush/commit\r
        // No need to call session.update()\r
        \r
        // Method 2: update() for detached entity\r
        Student detachedStudent = new Student("Tuhina Das", "Ichapur");\r
        detachedStudent.setId(2L);  // assume exists\r
        session.update(detachedStudent);\r
        \r
        // Method 3: merge() for merging detached state\r
        Student merged = (Student) session.merge(detachedStudent);\r
        \r
        tx.commit();\r
        session.close();\r
        factory.close();\r
    }\r
}`,G=`// DeleteExample.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.Transaction;\r
import org.hibernate.cfg.Configuration;\r
\r
public class DeleteExample {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        \r
        // Method 1: Delete managed entity\r
        Student student = session.get(Student.class, 3L);\r
        session.delete(student);  // schedules DELETE\r
        \r
        // Method 2: Delete with HQL (bulk)\r
        int deletedCount = session.createQuery("delete from Student where city = 'Ichapur'")\r
                                  .executeUpdate();\r
        \r
        // Method 3: Delete detached entity (must have @Version or same ID)\r
        Student detached = new Student();\r
        detached.setId(5L);\r
        session.delete(detached);\r
        \r
        tx.commit();\r
        session.close();\r
        factory.close();\r
    }\r
}`,Y=`// CrudComplete.java\r
// Complete service class for Student entity\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.Transaction;\r
import java.util.List;\r
\r
public class StudentService {\r
    private SessionFactory factory;\r
    \r
    public StudentService(SessionFactory factory) {\r
        this.factory = factory;\r
    }\r
    \r
    // CREATE\r
    public Long saveStudent(Student student) {\r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        Long id = (Long) session.save(student);\r
        tx.commit();\r
        session.close();\r
        return id;\r
    }\r
    \r
    // READ by ID\r
    public Student getStudent(Long id) {\r
        Session session = factory.openSession();\r
        Student student = session.get(Student.class, id);\r
        session.close();\r
        return student;\r
    }\r
    \r
    // READ all\r
    public List<Student> getAllStudents() {\r
        Session session = factory.openSession();\r
        List<Student> list = session.createQuery("from Student", Student.class).list();\r
        session.close();\r
        return list;\r
    }\r
    \r
    // UPDATE - using merge for detached\r
    public void updateStudent(Student student) {\r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        session.merge(student);  // copies state to managed instance\r
        tx.commit();\r
        session.close();\r
    }\r
    \r
    // DELETE\r
    public void deleteStudent(Long id) {\r
        Session session = factory.openSession();\r
        Transaction tx = session.beginTransaction();\r
        Student student = session.get(Student.class, id);\r
        if (student != null) {\r
            session.delete(student);\r
        }\r
        tx.commit();\r
        session.close();\r
    }\r
}`,V=[{question:"What is the difference between session.save() and session.persist()?",shortAnswer:"save() returns the generated ID and can persist outside transaction; persist() returns void and follows JPA spec – requires transaction.",explanation:"save() is Hibernate-specific, persist() is JPA-standard. If outside transaction, save() still inserts but doesn't rollback; persist() throws exception. Modern JPA code uses persist() for portability.",hint:"Which method would you use if you want to stay JPA-compliant?",level:"moderate",codeExample:`Long id = session.save(obj); // Hibernate
session.persist(obj); // JPA`},{question:"How does Hibernate know which objects to update automatically?",shortAnswer:"Through dirty checking: Hibernate compares the current state with a snapshot taken when the object was loaded.",explanation:"During flush, Hibernate iterates over all managed objects, checks which fields changed, and generates UPDATE statements accordingly. No manual update call needed.",hint:"Modify a field inside transaction after get() – watch the SQL log.",level:"expert",codeExample:`Student s = session.get(Student.class, 1L);
s.setName("New"); // Hibernate will UPDATE on commit`},{question:"Can you delete an entity without loading it first?",shortAnswer:"Yes, use session.delete() with a proxy or HQL bulk delete.",explanation:'Create a detached object with only ID set, then session.delete(detached). Or use session.createQuery("delete from Student where id = :id"). Both avoid loading the entity, improving performance.',hint:"Useful for large tables where loading just to delete is wasteful.",level:"expert",codeExample:"Student s = new Student(); s.setId(1L); session.delete(s);"},{question:"What is the difference between update() and merge()?",shortAnswer:"update() reattaches a detached entity and throws exception if object is already in session; merge() copies state to existing managed instance (safer).",explanation:"If you're unsure whether the object is detached or already managed, use merge(). It returns a managed copy. update() may cause NonUniqueObjectException if the same ID is already in session.",hint:"In web apps with detached objects, prefer merge().",level:"expert",codeExample:"Student managed = (Student) session.merge(detachedStudent);"},{question:"How do you perform bulk INSERTs efficiently with Hibernate?",shortAnswer:"Use batch insert with jdbc.batch_size, and flush/clear periodically, or use StatelessSession.",explanation:"Set hibernate.jdbc.batch_size=20-50. Then save many entities, and after every batch, call session.flush() and session.clear() to avoid memory issues. StatelessSession is even faster but loses caching.",hint:"Without batching, each save() is a separate INSERT.",level:"expert",codeExample:"for(int i=0;i<10000;i++){ session.save(entity); if(i%50==0){session.flush(); session.clear();}}"},{question:"What is the purpose of session.refresh()?",shortAnswer:"Refreshes a managed entity from the database, overwriting local changes.",explanation:"Useful when you suspect the database version is newer due to external updates. The entity's state is reloaded, and any local unflushed changes are lost.",hint:"Concurrency debugging: refresh() shows the latest DB state.",level:"moderate",codeExample:"session.refresh(student); // student now has DB values"},{question:"What happens if you call get() with non-existent ID?",shortAnswer:"get() returns null, no exception.",explanation:"Unlike load(), which throws ObjectNotFoundException when accessed, get() is safe for existence checks. Always check for null to avoid NPE.",hint:"Use get() when you're not sure the row exists.",level:"basic",codeExample:`Student s = session.get(Student.class, 999L);
if(s==null) System.out.println("Not found");`},{question:"How do you retrieve an entity using its natural ID (e.g., email)?",shortAnswer:"Use HQL or Criteria API, or @NaturalId with session.byNaturalId().",explanation:'If you mark a field as @NaturalId, Hibernate can load by that field using session.byNaturalId(Student.class).using("email", email).load(). This also caches the natural ID.',hint:"Natural IDs are business keys like email or username.",level:"expert",codeExample:'Student s = session.byNaturalId(Student.class).using("email", email).load();'},{question:"What is the effect of session.clear() on CRUD operations?",shortAnswer:"clear() detaches all managed objects from session. Pending changes not flushed are lost.",explanation:"After clear(), any objects previously loaded become detached. Subsequent modifications won't be automatically flushed unless you reattach them. Useful after batch processing to free memory.",hint:"Call clear() after batch flush to avoid memory blow.",level:"expert",codeExample:`session.save(entity); // not flushed
session.clear(); // entity becomes detached, no INSERT`},{question:"Can you call saveOrUpdate() on a new entity? What does it do?",shortAnswer:"saveOrUpdate() saves if ID is null or transient; updates if entity exists. It's Hibernate-specific, replaced by merge() in JPA.",explanation:"Hibernate checks the ID and version. If ID is null or transient (no DB row), it calls save(); otherwise update(). Modern JPA uses persist() for new and merge() for detached.",hint:"saveOrUpdate() is convenient but deprecated in favor of merge().",level:"moderate",codeExample:"session.saveOrUpdate(student);"}],X=()=>{const[n,x]=t.useState({intro:!1,create:!1,read:!1,update:!1,delete:!1,complete:!1,checklist:!1}),y=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(f=>({...f,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(f=>y(f,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=t.useRef(null),h=t.useRef(null),m=t.useRef(null),p=t.useRef(null),u=t.useRef(null),g=t.useRef(null),b=t.useRef(null);return t.useEffect(()=>{const r=[a(d,"intro"),a(h,"create"),a(m,"read"),a(p,"update"),a(u,"delete"),a(g,"complete"),a(b,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% {
        opacity: 0;
        transform: translateY(20px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp {
        animation: none;
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:s("text-center mb-16 transition-all duration-700 ease-out",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400",children:"CRUD Operations"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Create, Read, Update, Delete – the four essential database operations in Hibernate"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"📝"})," save · get · merge · delete · query"]})]}),e.jsxs("div",{ref:d,className:s("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",n.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🔄"})," The Four Pillars of Persistence"]}),e.jsxs("p",{className:"mb-3",children:["Every application that stores data needs to perform basic operations: ",e.jsx("strong",{children:"Create"})," (insert), ",e.jsx("strong",{children:"Read"})," (select), ",e.jsx("strong",{children:"Update"})," (modify), and ",e.jsx("strong",{children:"Delete"})," (remove). In Hibernate, these are done through the ",e.jsx("code",{children:"Session"})," object with methods like ",e.jsx("code",{children:"save()/persist()"}),", ",e.jsx("code",{children:"get()/load()"}),", ",e.jsx("code",{children:"update()/merge()"}),", and ",e.jsx("code",{children:"delete()"}),"."]}),e.jsx("p",{className:"mb-3",children:"Unlike JDBC where you write SQL statements manually, Hibernate lets you work with Java objects. Changes are automatically translated to INSERT, SELECT, UPDATE, or DELETE SQL when the session flushes."}),e.jsx("div",{className:"bg-teal-50 dark:bg-teal-900/20 p-4 rounded-xl mt-3 border-l-4 border-teal-500",children:e.jsxs("p",{className:"italic",children:["📚 Real-world: At ",e.jsx("strong",{children:"Barrackpore High School"}),", the admin needs to add a new student (Create), view student details (Read), change the student's city (Update), or remove a graduated student (Delete). Hibernate makes each operation a single method call."]})})]}),e.jsxs("div",{ref:h,className:s("mb-16",n.create?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"➕"})," Create (Insert)"]}),e.jsx(c,{fileModule:W,title:"CreateExample.java - Saving Entities",highlightLines:[14,15,16,17]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded",children:[e.jsx("strong",{children:"save() vs persist()"}),": save() returns generated ID immediately; persist() returns void and is JPA standard. Prefer persist() for JPA portability."]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-900/20 p-3 rounded",children:[e.jsx("strong",{children:"Automatic INSERT"}),": Occurs only on transaction commit or session flush, not at the moment of save()."]})]})]}),e.jsxs("div",{ref:m,className:s("mb-16",n.read?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🔍"})," Read (Select)"]}),e.jsx(c,{fileModule:_,title:"ReadExample.java - Retrieving Entities",highlightLines:[12,13,14,16,17,18]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-3 mt-4 text-sm",children:[e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-2 rounded",children:[e.jsx("strong",{children:"get()"}),": Hits DB immediately, returns null if not found."]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-2 rounded",children:[e.jsx("strong",{children:"load()"}),": Returns proxy, throws exception if not found on access."]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-900/20 p-2 rounded",children:[e.jsx("strong",{children:"HQL/Criteria"}),": For complex queries, use session.createQuery()."]})]})]}),e.jsxs("div",{ref:p,className:s("mb-16",n.update?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"✏️"})," Update (Modify)"]}),e.jsx(c,{fileModule:z,title:"UpdateExample.java - Modifying Data",highlightLines:[12,13,14,15,18,19,20]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["🔄 ",e.jsx("strong",{children:"Dirty checking:"})," If you modify a managed entity inside a transaction, Hibernate automatically generates an UPDATE at flush time. You don't need to call any method unless the entity is detached."]})]}),e.jsxs("div",{ref:u,className:s("mb-16",n.delete?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🗑️"})," Delete (Remove)"]}),e.jsx(c,{fileModule:G,title:"DeleteExample.java - Removing Entities",highlightLines:[12,13,14,15,16]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-3 rounded mt-3",children:[e.jsx("strong",{children:"⚠️ Important:"})," After deletion, the entity becomes transient (detached and removed from database). Do not reuse it."]})]}),e.jsxs("div",{ref:g,className:s("mb-16",n.complete?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🎯 Complete CRUD Service"}),e.jsx(c,{fileModule:Y,title:"StudentService.java - Full CRUD implementation",highlightLines:[8,9,10,11,12,13,14,15]})]}),e.jsxs("div",{ref:b,className:s("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",n.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"persist()"})," for new entities; use ",e.jsx("code",{children:"merge()"})," for detached entities (e.g., from web form)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Bulk operations:"})," For many updates/deletes, use HQL update/delete queries (e.g., ",e.jsx("code",{children:'session.createQuery("delete from Student where city = :city").executeUpdate()'}),")."]}),e.jsx("li",{children:"🔹 Always wrap CRUD in a transaction – otherwise, no changes are written to DB."}),e.jsx("li",{children:"🔹 After delete, set the entity reference to null to avoid accidental reuse."}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"@Version"})," for optimistic locking to prevent lost updates in concurrent scenarios."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"❌ Forgetting to begin transaction → no INSERT/UPDATE/DELETE executed."}),e.jsxs("li",{children:["❌ Calling ",e.jsx("code",{children:"update()"})," on a managed entity (unnecessary, dirty checking already does it)."]}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"merge()"})," incorrectly on a new entity – it becomes managed but may cause duplicate ID issues."]}),e.jsx("li",{children:"❌ Not closing the session → connection leaks."}),e.jsx("li",{children:"❌ Trying to read after session closed → LazyInitializationException."}),e.jsx("li",{children:"❌ Deleting an entity that has child associations without cascade → foreign key constraint violation."})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-green-600 dark:text-green-400 font-semibold",children:"✅ Mini Checklist: Begin transaction before any write operation. For reads, transaction is not required but recommended for consistency. Always close session in finally block."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["You are building a library system for ",e.jsx("strong",{children:"Naihati Public Library"}),`. A student borrows a book – that's a Create operation in a "BorrowRecord" table. When the student returns the book, you need to Update the return date. What happens if two librarians try to return the same book simultaneously? How does Hibernate handle concurrency if you use `,e.jsx("code",{children:"@Version"}),"?"]})]}),e.jsx(v,{title:"CRUD Operations - Expert FAQs",questions:V}),e.jsx("div",{className:"mt-12",children:e.jsx(w,{note:"📘 CRUD seems trivial but is the foundation. I've seen students write save() without transaction – the object never appears in DB. Another classic: trying to read after session.close(). My advice: always write a 'crudTemplate' method that handles session and transaction lifecycle. Also, demonstrate Hibernate's automatic dirty checking: modify an entity inside transaction and see the UPDATE without calling any method – that surprises beginners!"})})]})]})},se=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));export{ee as T,te as a,ne as b,ae as c,se as d};
