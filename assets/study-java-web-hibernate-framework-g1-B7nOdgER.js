import{b as s,j as e,a9 as n}from"./vendor-react-core-ChRuzK86.js";import{F as E,T as S}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{J as o}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const N=`// BasicHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import java.util.List;\r
\r
public class BasicHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // 1. Simple FROM (returns all students)\r
        List<Student> students = session.createQuery("FROM Student", Student.class).list();\r
        \r
        // 2. With alias\r
        List<Student> students2 = session.createQuery("FROM Student s", Student.class).list();\r
        \r
        // 3. SELECT specific fields (projection) – returns Object[]\r
        List<Object[]> namesAndCities = session.createQuery(\r
            "SELECT s.name, s.city FROM Student s", Object[].class).list();\r
        \r
        // 4. ORDER BY\r
        List<Student> sorted = session.createQuery(\r
            "FROM Student s ORDER BY s.name DESC", Student.class).list();\r
        \r
        // 5. DISTINCT\r
        List<String> distinctCities = session.createQuery(\r
            "SELECT DISTINCT s.city FROM Student s", String.class).list();\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,w=`// WhereHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import java.util.List;\r
\r
public class WhereHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // Simple condition\r
        List<Student> fromBarrackpore = session.createQuery(\r
            "FROM Student s WHERE s.city = 'Barrackpore'", Student.class).list();\r
        \r
        // Multiple conditions (AND, OR)\r
        List<Student> fromIchapur = session.createQuery(\r
            "FROM Student s WHERE s.city = 'Ichapur' AND s.age > 18", Student.class).list();\r
        \r
        // LIKE operator\r
        List<Student> nameStartingS = session.createQuery(\r
            "FROM Student s WHERE s.name LIKE 'S%'", Student.class).list();\r
        \r
        // BETWEEN\r
        List<Student> ageRange = session.createQuery(\r
            "FROM Student s WHERE s.age BETWEEN 10 AND 15", Student.class).list();\r
        \r
        // IN clause\r
        List<Student> inCities = session.createQuery(\r
            "FROM Student s WHERE s.city IN ('Barrackpore', 'Shyamnagar', 'Naihati')", Student.class).list();\r
        \r
        // IS NULL\r
        List<Student> missingCity = session.createQuery(\r
            "FROM Student s WHERE s.city IS NULL", Student.class).list();\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,L=`// JoinsHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import java.util.List;\r
\r
public class JoinsHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // INNER JOIN (students with their courses)\r
        List<Object[]> result = session.createQuery(\r
            "SELECT s.name, c.courseName FROM Student s JOIN s.courses c", Object[].class).list();\r
        \r
        // LEFT JOIN (include students with no courses)\r
        List<Student> studentsWithCourses = session.createQuery(\r
            "SELECT DISTINCT s FROM Student s LEFT JOIN s.courses c", Student.class).list();\r
        \r
        // JOIN FETCH – solves N+1 problem (loads courses immediately)\r
        List<Student> studentsWithCoursesFetched = session.createQuery(\r
            "FROM Student s JOIN FETCH s.courses c", Student.class).list();\r
        // Now courses are already loaded, no additional queries when accessed.\r
        \r
        // Fetch multiple associations? Use only one fetch join per query to avoid cartesian product.\r
        session.close();\r
        factory.close();\r
    }\r
}`,C=`// AggregatesHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
\r
public class AggregatesHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // COUNT\r
        Long studentCount = session.createQuery(\r
            "SELECT COUNT(s) FROM Student s", Long.class).uniqueResult();\r
        \r
        // SUM (assuming marks field exists)\r
        Double totalMarks = session.createQuery(\r
            "SELECT SUM(m.marks) FROM Student s JOIN s.marks m WHERE s.id = 1", Double.class).uniqueResult();\r
        \r
        // AVG\r
        Double avgAge = session.createQuery(\r
            "SELECT AVG(s.age) FROM Student s", Double.class).uniqueResult();\r
        \r
        // MIN / MAX\r
        Integer minAge = session.createQuery(\r
            "SELECT MIN(s.age) FROM Student s", Integer.class).uniqueResult();\r
        Integer maxAge = session.createQuery(\r
            "SELECT MAX(s.age) FROM Student s", Integer.class).uniqueResult();\r
        \r
        // GROUP BY and HAVING\r
        Object[] cityStats = (Object[]) session.createQuery(\r
            "SELECT s.city, COUNT(s) FROM Student s GROUP BY s.city HAVING COUNT(s) > 1", Object[].class).uniqueResult();\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,T=`// ParametersHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import org.hibernate.query.Query;\r
import java.util.List;\r
\r
public class ParametersHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        // Named parameters (recommended)\r
        Query<Student> query1 = session.createQuery(\r
            "FROM Student s WHERE s.city = :city AND s.age > :minAge", Student.class);\r
        query1.setParameter("city", "Barrackpore");\r
        query1.setParameter("minAge", 18);\r
        List<Student> result1 = query1.list();\r
        \r
        // Positional parameters (legacy, order matters)\r
        Query<Student> query2 = session.createQuery(\r
            "FROM Student s WHERE s.city = ?1 AND s.age > ?2", Student.class);\r
        query2.setParameter(1, "Shyamnagar");\r
        query2.setParameter(2, 20);\r
        List<Student> result2 = query2.list();\r
        \r
        // Parameter list for IN clause\r
        Query<Student> query3 = session.createQuery(\r
            "FROM Student s WHERE s.city IN :cities", Student.class);\r
        query3.setParameterList("cities", List.of("Barrackpore", "Ichapur"));\r
        List<Student> result3 = query3.list();\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,R=`// NamedQueries.java\r
import javax.persistence.*;\r
\r
// Define named queries on entity class\r
@NamedQueries({\r
    @NamedQuery(name = "Student.findByCity", query = "FROM Student s WHERE s.city = :city"),\r
    @NamedQuery(name = "Student.countByCity", query = "SELECT COUNT(s) FROM Student s WHERE s.city = :city")\r
})\r
@Entity\r
public class Student {\r
    // fields...\r
}\r
\r
// Usage in DAO\r
public class StudentDAO {\r
    public List<Student> getStudentsByCity(String city) {\r
        Session session = sessionFactory.getCurrentSession();\r
        Query<Student> query = session.createNamedQuery("Student.findByCity", Student.class);\r
        query.setParameter("city", city);\r
        return query.list();\r
    }\r
}\r
\r
// Also possible in XML (META-INF/orm.xml)\r
// <named-query name="Student.findByCity">\r
//   <query>FROM Student s WHERE s.city = :city</query>\r
// </named-query>`,O=`// PaginationHql.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
import org.hibernate.cfg.Configuration;\r
import org.hibernate.query.Query;\r
import java.util.List;\r
\r
public class PaginationHql {\r
    public static void main(String[] args) {\r
        SessionFactory factory = new Configuration().configure().buildSessionFactory();\r
        Session session = factory.openSession();\r
        \r
        int pageNumber = 2;     // 0-indexed (0 = first page)\r
        int pageSize = 10;\r
        \r
        Query<Student> query = session.createQuery("FROM Student s ORDER BY s.id", Student.class);\r
        query.setFirstResult(pageNumber * pageSize);  // offset\r
        query.setMaxResults(pageSize);               // limit\r
        \r
        List<Student> page = query.list();\r
        \r
        // Get total count for pagination UI\r
        Long totalCount = session.createQuery("SELECT COUNT(*) FROM Student", Long.class).uniqueResult();\r
        int totalPages = (int) Math.ceil((double) totalCount / pageSize);\r
        \r
        System.out.println("Page " + (pageNumber+1) + " of " + totalPages);\r
        \r
        session.close();\r
        factory.close();\r
    }\r
}`,I=[{question:"What is the main difference between HQL and SQL?",shortAnswer:"HQL operates on entity objects and their properties; SQL operates on tables and columns.",explanation:"HQL is database-independent, uses class names, property names, and supports polymorphic queries. SQL is database-specific and ties you to a particular schema.",hint:"Try writing 'FROM Student' vs 'SELECT * FROM students'.",level:"basic",codeExample:`HQL: FROM Student s WHERE s.city = 'Ichapur'
SQL: SELECT * FROM students WHERE city = 'Ichapur'`},{question:"What is the default return type of session.createQuery() when no type is specified?",shortAnswer:"org.hibernate.query.Query returning Object if using raw Hibernate, or TypedQuery with type parameter if using JPA.",explanation:"Modern Hibernate encourages using typed queries: session.createQuery(hql, Student.class). Without type, it returns raw Query and you need to cast results.",hint:"Always use the typed version to avoid ClassCastException.",level:"moderate",codeExample:'Query<Student> q = session.createQuery("FROM Student", Student.class);'},{question:"Explain the difference between JOIN and JOIN FETCH in HQL.",shortAnswer:"JOIN creates a projection or allows conditions on associated entities; JOIN FETCH eagerly loads the association in the same query (solves N+1).",explanation:"JOIN without FETCH only returns the root entity (unless you select the association). JOIN FETCH tells Hibernate to initialize the association when loading the root entity, avoiding additional queries.",hint:"Use JOIN FETCH when you know you'll need the association immediately.",level:"expert",codeExample:"FROM Student s JOIN FETCH s.courses WHERE s.id = 1"},{question:"How can you avoid the N+1 query problem using HQL?",shortAnswer:"Use JOIN FETCH or use a batch fetch strategy, or write a DTO query that fetches all needed data.",explanation:"JOIN FETCH retrieves the association in the same SELECT. For multiple collections, consider batch size or multiple queries.",hint:"See the SQL log: without FETCH, one query for parent, then N for children.",level:"moderate",codeExample:"FROM Student s JOIN FETCH s.address WHERE s.city = 'Barrackpore'"},{question:"What is the purpose of the SELECT clause in HQL? Is it mandatory?",shortAnswer:"SELECT is optional – if omitted, it implies SELECT * (all properties).",explanation:"You can write 'FROM Student' which returns full entities. Explicit SELECT is needed for projections (specific fields) or aggregate results.",hint:"Use projections to improve performance when you don't need the whole entity.",level:"basic",codeExample:"SELECT s.name, s.city FROM Student s"},{question:"How do you perform a bulk update using HQL?",shortAnswer:"Use UPDATE ... SET ... WHERE query and call executeUpdate().",explanation:"Bulk HQL updates bypass the session cache and directly execute SQL. You need to clear() or refresh affected entities to avoid stale state.",hint:"After bulk update, session.clear() to avoid inconsistent persistence context.",level:"moderate",codeExample:`int updated = session.createQuery("UPDATE Student SET city = :newCity WHERE city = :oldCity")
.setParameter("newCity", "Shyamnagar")
.setParameter("oldCity", "Ichapur")
.executeUpdate();`},{question:"How do you write a native SQL query in Hibernate? What are the trade-offs?",shortAnswer:"Use session.createNativeQuery(). Trade-off: database dependency, but can use vendor-specific features.",explanation:"Native queries return raw SQL results; you can map to entities using addEntity() or to DTOs with @SqlResultSetMapping. They don't support caching unless explicitly configured.",hint:"Use native SQL for complex reports or when HQL cannot express something.",level:"expert",codeExample:'NativeQuery<Student> q = session.createNativeQuery("SELECT * FROM students WHERE city = ?", Student.class);'},{question:"What is the difference between list() and uniqueResult()?",shortAnswer:"list() returns multiple rows as a List; uniqueResult() returns a single result or null (if zero rows).",explanation:"If the query returns more than one row, uniqueResult() throws NonUniqueResultException. For zero rows, uniqueResult() returns null (Hibernate 5+).",hint:"Use uniqueResult() when exactly zero or one result expected.",level:"moderate",codeExample:`Student s = session.createQuery("FROM Student WHERE id = :id", Student.class)
.setParameter("id", 1L).uniqueResult();`},{question:"How can you paginate results in HQL without loading all rows?",shortAnswer:"Use setFirstResult() (offset) and setMaxResults() (limit).",explanation:"Hibernate translates these to database-specific pagination (LIMIT/OFFSET, ROWNUM, etc.). This is efficient even for large result sets.",hint:"Combine with ORDER BY for consistent pagination.",level:"moderate",codeExample:"query.setFirstResult(20).setMaxResults(10);"},{question:"What are named parameters and why are they better than positional parameters?",shortAnswer:"Named parameters use :name and are easier to read, less error-prone, and can be used multiple times.",explanation:"Positional parameters (?1, ?2) rely on order, which can break when query changes. Named parameters are self-documenting and safer.",hint:"Always prefer named parameters for maintainability.",level:"basic",codeExample:'query.setParameter("city", "Barrackpore"); // vs setParameter(1, "Barrackpore")'},{question:"How do you write an HQL query that returns a DTO instead of an entity?",shortAnswer:"Use SELECT NEW fully.qualified.ClassName(field1, field2) FROM ...",explanation:"This constructor expression allows you to project results into a non-entity class (DTO) without needing a separate result set mapping.",hint:"More efficient than returning full entities when only few fields needed.",level:"expert",codeExample:"SELECT NEW com.school.dto.StudentNameDTO(s.name, s.city) FROM Student s"},{question:"Explain the difference between INNER JOIN and LEFT JOIN in HQL.",shortAnswer:"INNER JOIN returns only entities that have a matching association; LEFT JOIN returns all root entities regardless of association existence (null for missing).",explanation:"Same as SQL JOIN semantics. LEFT JOIN is useful when you want to include entities even if they have no related rows.",hint:"Use LEFT JOIN when you need to see students even if they are not enrolled in any course.",level:"moderate",codeExample:"FROM Student s LEFT JOIN s.courses c WHERE c.courseName IS NULL"},{question:"How does HQL handle polymorphism?",shortAnswer:"HQL automatically returns instances of subclasses when querying a superclass or interface.",explanation:"If you query 'FROM Payment', it returns all Payment, CreditCardPayment, CashPayment objects. This is implicit and requires no special syntax.",hint:"Use treat for downcasting: 'FROM Payment p WHERE treat(p as CreditCardPayment).cardType = 'VISA'",level:"expert",codeExample:"FROM Animal a // returns Cat, Dog, etc."},{question:"What is the purpose of the HQL 'SIZE' function?",shortAnswer:"SIZE returns the number of elements in a collection association.",explanation:"Can be used in WHERE clause or SELECT. Example: WHERE SIZE(s.addresses) > 2. Also use 'IS EMPTY' to check for empty collections.",hint:"SIZE works even with lazy collections without loading them? Actually, it may cause a query.",level:"moderate",codeExample:"FROM Student s WHERE SIZE(s.courses) > 3"},{question:"Can you use aggregate functions in HQL without GROUP BY?",shortAnswer:"Yes, single aggregate returns one row; mixing aggregate and non-aggregate forces GROUP BY.",explanation:"SELECT COUNT(s), AVG(s.age) FROM Student is allowed. But SELECT s.name, COUNT(s.courses) would require GROUP BY s.name.",hint:"Most SQL rules apply in HQL aggregates.",level:"moderate",codeExample:"SELECT MAX(s.age), MIN(s.age) FROM Student s"},{question:"How do you write a subquery in HQL?",shortAnswer:"Enclose subquery in parentheses, usually in WHERE or SELECT clause.",explanation:"Subqueries can refer to outer query aliases (correlated). They can return single values or lists (using IN, EXISTS, etc.).",hint:"Use subqueries when a JOIN is not feasible or when you need aggregation on related data.",level:"expert",codeExample:"FROM Student s WHERE s.age > (SELECT AVG(age) FROM Student)"},{question:"What is the difference between Query.list() and Query.scroll()?",shortAnswer:"list() loads all results into memory; scroll() returns a scrollable result set that fetches rows on demand (suitable for large results).",explanation:"scroll() uses database cursor if supported, but requires keeping the session open. Useful for processing millions of rows.",hint:"For very large result sets, consider StatelessSession and scroll.",level:"expert",codeExample:"ScrollableResults sr = query.scroll(); while(sr.next()) { Object[] row = sr.get(); }"},{question:"Explain the use of 'FETCH' with 'JOIN' in HQL and its effect on caching.",shortAnswer:"JOIN FETCH populates the association in the same query, and the fetched data is stored in the session cache (first-level).",explanation:"Second-level cache may still be queried if the entity is cacheable. JOIN FETCH can lead to repeated data if used with multiple collections.",hint:"Avoid JOIN FETCH on multiple collections – use batch fetching instead.",level:"expert",codeExample:"FROM Parent p JOIN FETCH p.children WHERE p.id = 1"},{question:"How do you use HQL with Enums?",shortAnswer:"Refer to enum property directly: WHERE s.status = com.school.Status.ACTIVE or by constant with .",explanation:"If the enum is a string persisted, you can also use a parameter: setParameter('status', Status.ACTIVE). Hibernate converts to database value.",hint:"Always use parameter binding for enums to avoid string concatenation.",level:"moderate",codeExample:"FROM Student s WHERE s.status = :status"},{question:"What is the purpose of the 'ELEMENTS' function in HQL?",shortAnswer:"ELEMENTS is used to refer to elements of a collection in a join, but it's largely obsolete now – standard joins are preferred.",explanation:"Old syntax: FROM Student s, IN(s.courses) c; new syntax: FROM Student s JOIN s.courses c.",hint:"Don't use ELEMENTS – use JOIN for clarity.",level:"expert",codeExample:"FROM Student s, IN(s.courses) c WHERE c.name = 'Math' // old style"},{question:"How can you call a stored procedure using HQL or Hibernate?",shortAnswer:"Use session.createStoredProcedureQuery() or @NamedStoredProcedureQuery.",explanation:"HQL does not directly call stored procedures; JPA 2.1 introduced StoredProcedureQuery. You can also use native SQL CallableStatement.",hint:"Stored procedures reduce database coupling – use with caution.",level:"expert",codeExample:'StoredProcedureQuery sp = session.createStoredProcedureQuery("get_students");'},{question:"What is the difference between 'IN' and 'EXISTS' in HQL?",shortAnswer:"IN is used for a list of values or subquery result; EXISTS checks for existence of at least one row in subquery.",explanation:"EXISTS is often more efficient for subqueries because it stops as soon as a match is found. IN may evaluate the whole subquery.",hint:"Prefer EXISTS for correlated subqueries.",level:"expert",codeExample:"FROM Student s WHERE EXISTS (SELECT 1 FROM Enrollment e WHERE e.student = s AND e.grade > 90)"},{question:"How do you write a query that returns entities with their count of associated objects?",shortAnswer:"Use GROUP BY and HAVING, or SELECT entity, COUNT(association).",explanation:"Example: SELECT s, COUNT(c) FROM Student s JOIN s.courses c GROUP BY s. Returns List<Object[]> where first element is Student, second is count.",hint:"Project both the entity and the count.",level:"moderate",codeExample:"SELECT s, SIZE(s.courses) FROM Student s"},{question:"Explain the timezone handling when querying date/time fields in HQL.",shortAnswer:"HQL uses the JVM timezone unless the database or JDBC driver is configured otherwise. Use Temporal annotations.",explanation:"For date/time comparisons, ensure consistent timezone. You can set the session timezone using hibernate.jdbc.time_zone property.",hint:"Use UTC for database storage to avoid timezone issues.",level:"expert",codeExample:"hibernate.jdbc.time_zone = UTC"},{question:"What is the difference between 'WHERE' and 'HAVING' in HQL?",shortAnswer:"WHERE filters rows before grouping; HAVING filters groups after aggregation.",explanation:"HAVING is used with GROUP BY and aggregate conditions (e.g., COUNT(*) > 5). You cannot use aggregates in WHERE.",hint:"Remember: WHERE → GROUP BY → HAVING → ORDER BY.",level:"moderate",codeExample:"SELECT city, COUNT(*) FROM Student GROUP BY city HAVING COUNT(*) > 2"},{question:"Can you use arithmetic expressions in HQL SELECT and WHERE clauses?",shortAnswer:"Yes: +, -, *, /, % can be used on numeric properties and literals.",explanation:"Example: SELECT s.age + 5, s.age * 1.1 FROM Student s WHERE s.age * 2 > 50.",hint:"Use parentheses for clarity.",level:"moderate",codeExample:"FROM Student s WHERE s.age / 2 > 10"},{question:"How does HQL handle caching?",shortAnswer:"Query results can be cached using query.setCacheable(true) if second-level cache is enabled.",explanation:"Query cache stores the identifiers of returned entities; the entities themselves come from entity cache. For projections, values are cached directly.",hint:"Enable query cache only for queries that are executed frequently with same parameters.",level:"expert",codeExample:'query.setCacheable(true).setCacheRegion("student.queries");'},{question:"What is the purpose of the 'VERSIONED' keyword in HQL update queries?",shortAnswer:"UPDATE VERSIONED updates the version column of entities even if the updated fields don't include the version.",explanation:"It forces the version number to increment for optimistically locked entities, even if the update does not modify the entity. Useful for custom update statements.",hint:"Rarely needed, but important for consistency with optimistic locking.",level:"expert",codeExample:"UPDATE VERSIONED Student s SET s.city = :newCity WHERE s.city = :oldCity"},{question:"How do you use HQL with collections of basic types (e.g., List<String>)?",shortAnswer:"Reference the collection element as if it were a property: SELECT s FROM Student s JOIN s.phoneNumbers p WHERE p LIKE '91%'.",explanation:"If the collection is of basic type, the join element is that type. You can treat it like any other path.",hint:"Be careful with duplicate results: use DISTINCT.",level:"expert",codeExample:"SELECT DISTINCT s FROM Student s JOIN s.emails e WHERE e LIKE '%@school.com'"},{question:"What is the most common mistake when writing HQL for the first time?",shortAnswer:"Using table or column names instead of entity/property names, causing QuerySyntaxException.",explanation:"Newcomers often write 'SELECT * FROM students' and wonder why Hibernate complains. HQL is case-sensitive for properties, but not for keywords.",hint:"If you see 'table not mapped', you're using SQL, not HQL.",level:"basic",codeExample:`Wrong: FROM students WHERE city = 'Barrackpore'
Correct: FROM Student s WHERE s.city = 'Barrackpore'`}],A=()=>{const[t,x]=s.useState({intro:!1,basic:!1,where:!1,joins:!1,aggregates:!1,parameters:!1,named:!1,pagination:!1,checklist:!1}),f=(l,c)=>{l.forEach(j=>{j.isIntersecting&&x(v=>({...v,[c]:!0}))})},a=(l,c)=>{if(!l.current)return;const j=new IntersectionObserver(v=>f(v,c),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return j.observe(l.current),j},d=s.useRef(null),m=s.useRef(null),h=s.useRef(null),p=s.useRef(null),y=s.useRef(null),u=s.useRef(null),g=s.useRef(null),b=s.useRef(null),r=s.useRef(null);return s.useEffect(()=>{const l=[a(d,"intro"),a(m,"basic"),a(h,"where"),a(p,"joins"),a(y,"aggregates"),a(u,"parameters"),a(g,"named"),a(b,"pagination"),a(r,"checklist")];return()=>l.forEach(c=>c&&c.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp { animation: none; opacity: 1; transform: translateY(0); }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:n("text-center mb-16 transition-all duration-700 ease-out",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400",children:"Hibernate Query Language (HQL)"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Object-oriented queries that work with entities, not tables"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"📊"})," FROM · WHERE · JOIN · GROUP BY · ORDER BY"]})]}),e.jsxs("div",{ref:d,className:n("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🔍"})," What is HQL?"]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Hibernate Query Language (HQL)"})," is an object-oriented query language, similar to SQL, but instead of table and column names, you use Java class and property names. HQL queries are translated by Hibernate into SQL for the target database."]}),e.jsx("p",{className:"mb-3",children:"Benefits: database independence, polymorphic queries, support for joins, pagination, named parameters, and aggregate functions."}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"SQL:"}),e.jsx("br",{}),e.jsx("code",{children:"SELECT * FROM students WHERE city = 'Barrackpore'"})]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"HQL:"}),e.jsx("br",{}),e.jsx("code",{children:"FROM Student s WHERE s.city = 'Barrackpore'"})]})]}),e.jsx("div",{className:"bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl mt-4 border-l-4 border-orange-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: In a school management system for ",e.jsx("strong",{children:"Ichapur High School"}),", you can write ",e.jsx("code",{children:`"FROM Student s WHERE s.classroom = '10A'"`})," – no table names, no column names, just Java objects."]})})]}),e.jsxs("div",{ref:m,className:n("mb-16",t.basic?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📘 Basic HQL Queries"}),e.jsx(o,{fileModule:N,title:"BasicHql.java - Simple SELECT, aliases, ORDER BY",highlightLines:[10,11,12,13,14,15]})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.where?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔍 Filtering with WHERE"}),e.jsx(o,{fileModule:w,title:"WhereHql.java - Conditions, logical operators, BETWEEN, LIKE, IN",highlightLines:[12,13,14,15,16]})]}),e.jsxs("div",{ref:p,className:n("mb-16",t.joins?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🤝 Joins in HQL"}),e.jsx(o,{fileModule:L,title:"JoinsHql.java - INNER JOIN, LEFT JOIN, FETCH JOIN",highlightLines:[13,14,15,16,17,18,19]}),e.jsxs("div",{className:"mt-3 bg-blue-50 dark:bg-blue-900/20 p-3 rounded",children:[e.jsx("strong",{children:"💡 JOIN FETCH:"})," Solves N+1 problem by retrieving associations in a single query."]})]}),e.jsxs("div",{ref:y,className:n("mb-16",t.aggregates?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📈 Aggregate Functions & GROUP BY"}),e.jsx(o,{fileModule:C,title:"AggregatesHql.java - COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING",highlightLines:[14,15,16,17,18,19]})]}),e.jsxs("div",{ref:u,className:n("mb-16",t.parameters?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔗 Named & Positional Parameters"}),e.jsx(o,{fileModule:T,title:"ParametersHql.java - Named parameters (:name) and positional (?)",highlightLines:[12,13,14,15,16]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["✅ Always use ",e.jsx("strong",{children:"named parameters"})," for readability and safety (prevents SQL injection)."]})]}),e.jsxs("div",{ref:g,className:n("mb-16",t.named?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🏷️ Named Queries (Predefined HQL)"}),e.jsx(o,{fileModule:R,title:"NamedQueries.java - @NamedQuery annotation and XML definition",highlightLines:[5,6,7,8,9,10,11,12,13]})]}),e.jsxs("div",{ref:b,className:n("mb-16",t.pagination?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.8s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📄 Pagination with setFirstResult() & setMaxResults()"}),e.jsx(o,{fileModule:O,title:"PaginationHql.java - Page through results efficiently",highlightLines:[10,11,12]})]}),e.jsxs("div",{ref:r,className:n("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",t.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.9s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 Use ",e.jsx("strong",{children:"named parameters"})," (",e.jsx("code",{children:":name"}),") instead of positional parameters – more readable and maintainable."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"JOIN FETCH"})," is your best friend for avoiding LazyInitializationException, but beware of cartesian products if you fetch multiple collections."]}),e.jsxs("li",{children:["🔹 Always use ",e.jsx("strong",{children:"projections"})," (SELECT specific fields) when you don't need full entities – reduces memory and network overhead."]}),e.jsxs("li",{children:["🔹 For dynamic queries, consider ",e.jsx("strong",{children:"Criteria API"})," or ",e.jsx("strong",{children:"JPA Specification"})," instead of string concatenation."]}),e.jsxs("li",{children:["🔹 Enable ",e.jsx("code",{children:"hibernate.show_sql"})," and ",e.jsx("code",{children:"hibernate.format_sql"})," to see the generated SQL – helps understand performance."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsx("li",{children:"❌ Using table/column names instead of entity/property names → Hibernate throws QuerySyntaxException."}),e.jsxs("li",{children:["❌ Forgetting the ",e.jsx("code",{children:"SELECT"}),' keyword – "FROM Student" works, but "SELECT s FROM Student s" is clearer.']}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"JOIN FETCH"})," on multiple collections → cartesian product, may return huge result sets."]}),e.jsxs("li",{children:["❌ Not handling ",e.jsx("code",{children:"NoResultException"})," – ",e.jsx("code",{children:"uniqueResult()"})," can return null only if you use ",e.jsx("code",{children:"getSingleResult()"})," (throws)."]}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"list()"})," for huge result sets without pagination → memory overload."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsxs("p",{className:"text-orange-600 dark:text-orange-400 font-semibold",children:["✅ Mini Checklist: Always test HQL on a small dataset first. Use named parameters. For joins, prefer ",e.jsx("code",{children:"JOIN FETCH"})," only when needed. Enable SQL logging for debugging."]})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["You need to find all students from ",e.jsx("strong",{children:"Shyamnagar"})," who scored above 80% in Mathematics. Their addresses and marks are in separate related entities. Would you write a single HQL with JOIN FETCH, or fetch students first then lazily load marks? How many queries would each approach generate?"]})]}),e.jsx(E,{title:"Hibernate Query Language (HQL) - Expert FAQs",questions:I}),e.jsx("div",{className:"mt-12",children:e.jsx(S,{note:"📖 HQL is one of the most powerful features of Hibernate. Students often struggle switching from SQL mindset. I tell them: 'Forget columns; think objects and their fields.' Show the generated SQL side-by-side – that's the 'aha!' moment. Also, demonstrate the N+1 problem with a loop and then show how JOIN FETCH magically reduces it to one query. They'll appreciate HQL's elegance."})})]})]})},he=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),M=`// OneToOne.java\r
import javax.persistence.*;\r
\r
// Owner side (has foreign key)\r
@Entity\r
public class Person {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    \r
    @OneToOne(cascade = CascadeType.ALL)\r
    @JoinColumn(name = "passport_id", unique = true)\r
    private Passport passport;\r
    // getters/setters\r
}\r
\r
// Inverse side (mappedBy)\r
@Entity\r
public class Passport {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String number;\r
    \r
    @OneToOne(mappedBy = "passport")  // no foreign key\r
    private Person person;\r
    // getters/setters\r
}\r
\r
// Alternative: shared primary key (using @MapsId)\r
@Entity\r
public class Employee {\r
    @Id\r
    private Long id;\r
    @OneToOne\r
    @MapsId\r
    @JoinColumn(name = "id")\r
    private EmployeeDetails details;\r
}`,k=`// OneToMany.java - One side (Classroom)\r
import javax.persistence.*;\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
@Entity\r
public class Classroom {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    \r
    @OneToMany(mappedBy = "classroom", cascade = CascadeType.ALL, fetch = FetchType.LAZY)\r
    private List<Student> students = new ArrayList<>();\r
    \r
    // helper method to maintain both sides\r
    public void addStudent(Student student) {\r
        students.add(student);\r
        student.setClassroom(this);\r
    }\r
}`,q=`// ManyToOne.java - Many side (Student)\r
import javax.persistence.*;\r
\r
@Entity\r
public class Student {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    \r
    @ManyToOne(fetch = FetchType.LAZY)\r
    @JoinColumn(name = "classroom_id")\r
    private Classroom classroom;\r
    \r
    // getters/setters\r
}`,H=`// ManyToMany.java - Many-to-Many with join table\r
import javax.persistence.*;\r
import java.util.HashSet;\r
import java.util.Set;\r
\r
@Entity\r
public class Student {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    \r
    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})\r
    @JoinTable(\r
        name = "student_course",\r
        joinColumns = @JoinColumn(name = "student_id"),\r
        inverseJoinColumns = @JoinColumn(name = "course_id")\r
    )\r
    private Set<Course> courses = new HashSet<>();\r
}\r
\r
@Entity\r
public class Course {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String title;\r
    \r
    @ManyToMany(mappedBy = "courses")\r
    private Set<Student> students = new HashSet<>();\r
}`,F=`// CascadeExample.java - Different cascade types\r
import javax.persistence.*;\r
\r
@Entity\r
public class Parent {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    // PERSIST → save child automatically when parent saved\r
    @OneToMany(mappedBy = "parent", cascade = CascadeType.PERSIST)\r
    private List<Child> children;\r
    \r
    // REMOVE → delete child when parent deleted\r
    @OneToMany(mappedBy = "parent", cascade = CascadeType.REMOVE)\r
    private List<Child> removableChildren;\r
    \r
    // ALL → all operations cascade\r
    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL)\r
    private List<Child> allCascadeChildren;\r
    \r
    // DETACH, MERGE, REFRESH also available\r
}`,P=`// OrphanRemoval.java - When a child is removed from collection, it's deleted\r
import javax.persistence.*;\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
@Entity\r
public class ParentWithOrphan {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, orphanRemoval = true)\r
    private List<Child> children = new ArrayList<>();\r
    \r
    public void removeChild(Child child) {\r
        children.remove(child);\r
        child.setParent(null);  // orphanRemoval will delete the child from DB\r
    }\r
}`,Q=[{question:"What is the difference between @OneToMany and @ManyToOne?",shortAnswer:"@OneToMany is the one side, @ManyToOne is the many side. They are opposite ends of the same relationship.",explanation:"In a bidirectional one-to-many, the many side (with @ManyToOne) owns the foreign key. The one side uses mappedBy to indicate it's the inverse.",hint:"Think of Classroom (one) and Student (many).",level:"basic",codeExample:`class Classroom { @OneToMany(mappedBy="classroom") List<Student> students; }
class Student { @ManyToOne Classroom classroom; }`},{question:"What does the 'mappedBy' attribute do?",shortAnswer:"It indicates that the other side of the bidirectional relationship owns the association (has the foreign key).",explanation:"mappedBy tells Hibernate not to create a foreign key column on this side. The value is the property name on the owning side.",hint:"Without mappedBy, Hibernate creates two foreign keys.",level:"moderate",codeExample:'@OneToMany(mappedBy = "student") // student is field in Address entity'},{question:"What is the default fetch type for @OneToMany and @ManyToOne?",shortAnswer:"@OneToMany defaults to LAZY; @ManyToOne defaults to EAGER.",explanation:"This is for performance reasons: a collection could be huge, but a single reference is usually okay. You can override with fetch = FetchType.LAZY/EAGER.",hint:"@ManyToOne(fetch = FetchType.LAZY) is recommended for most cases.",level:"moderate",codeExample:"@ManyToOne(fetch = FetchType.LAZY)"},{question:"How do you implement a many-to-many relationship with additional columns (e.g., enrollment date)?",shortAnswer:"Create an intermediate entity (e.g., Enrollment) with @ManyToOne to both sides, plus extra fields.",explanation:"The join table becomes an entity. Student has @OneToMany to Enrollment, Course has @OneToMany to Enrollment. Enrollment has @ManyToOne to both.",hint:"This pattern is called 'associative entity' or 'junction table with extra attributes'.",level:"expert",codeExample:"public class Enrollment { @ManyToOne Student student; @ManyToOne Course course; LocalDate enrollmentDate; }"},{question:"Explain the purpose of @JoinColumn and @JoinTable.",shortAnswer:"@JoinColumn specifies foreign key column name for one-to-one/many-to-one; @JoinTable defines a join table for many-to-many.",explanation:"@JoinColumn is used on owning side. @JoinTable defines name, joinColumns, inverseJoinColumns.",hint:"Default names are often ugly; customize them.",level:"moderate",codeExample:`@JoinColumn(name = "passport_id")
@JoinTable(name = "student_course", joinColumns = @JoinColumn(name="student"))`},{question:"What is the difference between CascadeType.REMOVE and orphanRemoval=true?",shortAnswer:"CascadeType.REMOVE deletes children when parent is deleted; orphanRemoval deletes child when removed from parent collection (even if parent remains).",explanation:"orphanRemoval is more aggressive: as soon as a child is dereferenced from the parent, it's deleted from DB.",hint:"Use orphanRemoval for composition (parent owns child lifecycle).",level:"expert",codeExample:"@OneToMany(orphanRemoval = true) // remove from collection → delete from DB"},{question:"How can you avoid the N+1 query problem in one-to-many collections?",shortAnswer:"Use JOIN FETCH in HQL, entity graph, or batch fetching.",explanation:"JOIN FETCH loads the collection in the same query. But careful: fetching multiple collections causes cartesian product. Use batch size as alternative.",hint:"Query: FROM Student s JOIN FETCH s.courses WHERE s.id = 1",level:"expert",codeExample:'List<Student> students = session.createQuery("FROM Student s JOIN FETCH s.courses", Student.class).list();'},{question:"What is the 'owner side' of a bidirectional relationship?",shortAnswer:"The side that contains the foreign key (usually @ManyToOne or @OneToOne with @JoinColumn).",explanation:"Hibernate only tracks changes from the owner side. Updates to the inverse side (mappedBy) are ignored unless you synchronize both sides.",hint:"Always set both sides in code, but only the owner side matters for persistence.",level:"moderate",codeExample:`student.setClassroom(classroom); // owner side
classroom.getStudents().add(student); // must also set for consistency`},{question:"Can you have a unidirectional @OneToMany? How is it mapped?",shortAnswer:"Yes, use @OneToMany without mappedBy and @JoinColumn on the collection (or join table).",explanation:"Unidirectional one-to-many uses a foreign key column in the child table but without a many-to-one on child. This is less common.",hint:"Not recommended because it may cause extra update statements.",level:"expert",codeExample:'@OneToMany @JoinColumn(name = "classroom_id") private List<Student> students;'},{question:"What is the effect of cascade = CascadeType.PERSIST on a one-to-many?",shortAnswer:"When you save the parent, all new children in the collection are also saved (persisted).",explanation:"Without it, you must save each child explicitly or get TransientObjectException.",hint:"Very useful for parent-child aggregations.",level:"moderate",codeExample:"parent.getChildren().add(newChild); session.save(parent); // child also saved"}],D=()=>{const[t,x]=s.useState({intro:!1,oneToOne:!1,oneToMany:!1,manyToOne:!1,manyToMany:!1,cascade:!1,checklist:!1}),f=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(c=>({...c,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(c=>f(c,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=s.useRef(null),m=s.useRef(null),h=s.useRef(null),p=s.useRef(null),y=s.useRef(null),u=s.useRef(null),g=s.useRef(null);return s.useEffect(()=>{const r=[a(d,"intro"),a(m,"oneToOne"),a(h,"oneToMany"),a(p,"manyToOne"),a(y,"manyToMany"),a(u,"cascade"),a(g,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp { animation: none; opacity: 1; transform: translateY(0); }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:n("text-center mb-16 transition-all duration-700 ease-out",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400",children:"Relationship Mappings"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Connecting entities: One-to-One, One-to-Many, Many-to-One, Many-to-Many"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"🔗"})," @OneToOne · @OneToMany · @ManyToOne · @ManyToMany · Cascade"]})]}),e.jsxs("div",{ref:d,className:n("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🧩"})," Why Entity Relationships?"]}),e.jsx("p",{className:"mb-3",children:"Real-world data is connected. A student has an address (one-to-one), a student belongs to a classroom (many-to-one), a classroom has many students (one-to-many), and a student can enroll in many courses while a course has many students (many-to-many). Hibernate maps these relationships using annotations, preserving referential integrity and enabling object navigation."}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"📌 One-to-One"}),": Person ↔ Passport, Student ↔ Locker"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"📌 One-to-Many / Many-to-One"}),": Classroom → Students (bidirectional)"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"📌 Many-to-Many"}),": Student ↔ Course (via join table)"]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl mt-4 border-l-4 border-indigo-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: At ",e.jsx("strong",{children:"Naihati High School"}),", a Student has one Address, one Classroom (many-to-one), and many Courses (many-to-many). Hibernate lets us navigate like ",e.jsx("code",{children:"student.getCourses()"})," without writing JOIN queries."]})})]}),e.jsxs("div",{ref:m,className:n("mb-16",t.oneToOne?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔂 One-to-One Mapping"}),e.jsxs("p",{className:"mb-2",children:["Two entities share a unique relationship. One side is the owner (with foreign key), the other uses ",e.jsx("code",{children:"mappedBy"}),"."]}),e.jsx(o,{fileModule:M,title:"OneToOne.java - Person ↔ Passport (shared primary key / foreign key)",highlightLines:[6,7,8,9,10,11,12,13]})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.oneToMany?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📦 One-to-Many (Bidirectional)"}),e.jsx(o,{fileModule:k,title:"OneToMany.java - Classroom → Students (One-to-Many)",highlightLines:[8,9,10,11,12,13,14,15]})]}),e.jsxs("div",{ref:p,className:n("mb-16",t.manyToOne?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"👥 Many-to-One (the owning side)"}),e.jsx(o,{fileModule:q,title:"ManyToOne.java - Student → Classroom (Many-to-One)",highlightLines:[9,10,11]}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["✅ In bidirectional one-to-many, the many side (with ",e.jsx("code",{children:"@ManyToOne"}),") is the owner; the one side uses ",e.jsx("code",{children:"mappedBy"}),"."]})]}),e.jsxs("div",{ref:y,className:n("mb-16",t.manyToMany?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔄 Many-to-Many"}),e.jsx("p",{className:"mb-2",children:"Uses a join table. Can be unidirectional or bidirectional."}),e.jsx(o,{fileModule:H,title:"ManyToMany.java - Student ↔ Course (with join table)",highlightLines:[8,9,10,11,12,13,14,15,16,17]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded mt-3 text-sm",children:[e.jsx("strong",{children:"⚠️ Warning:"})," Avoid cascading ALL on ManyToMany – may cause unintended deletes."]})]}),e.jsxs("div",{ref:u,className:n("mb-16",t.cascade?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"⛓️ Cascade Types & Orphan Removal"}),e.jsx(o,{fileModule:F,title:"CascadeExample.java - PERSIST, MERGE, REMOVE, ALL, DETACH, REFRESH",highlightLines:[6,7,8,9,10]}),e.jsx(o,{fileModule:P,title:"OrphanRemoval.java - When a child is removed from collection, it is deleted",highlightLines:[6,7]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-3 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:[e.jsx("strong",{children:"CascadeType.PERSIST"})," – save child when parent saves"]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:[e.jsx("strong",{children:"CascadeType.REMOVE"})," – delete child when parent deleted"]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:[e.jsx("strong",{children:"orphanRemoval=true"})," – delete child when removed from collection"]})]})]}),e.jsxs("div",{ref:g,className:n("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",t.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Always set both sides"})," of bidirectional relationships in code – don't rely on Hibernate to fix them."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:'@JoinColumn(name="fk_column")'})," to customize foreign key name."]}),e.jsxs("li",{children:["🔹 Prefer ",e.jsx("code",{children:"Set"})," over ",e.jsx("code",{children:"List"})," for collections to avoid duplicate entries and performance issues."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"LAZY"})," is default for ",e.jsx("code",{children:"@OneToMany"})," and ",e.jsx("code",{children:"@ManyToMany"})," – that's good. Use ",e.jsx("code",{children:"JOIN FETCH"})," when needed."]}),e.jsxs("li",{children:["🔹 For many-to-many with extra columns (e.g., enrollment date), create an intermediate entity (",e.jsx("code",{children:"@ManyToOne"})," on both sides with additional fields)."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ Forgetting ",e.jsx("code",{children:"mappedBy"})," on the inverse side → Hibernate creates two foreign keys."]}),e.jsxs("li",{children:["❌ Using ",e.jsx("code",{children:"CascadeType.REMOVE"})," on many-to-many – deletes unrelated entities."]}),e.jsxs("li",{children:["❌ Not overriding ",e.jsx("code",{children:"equals/hashCode"})," when using Set → duplicates or missing items."]}),e.jsx("li",{children:"❌ Fetching large collections eagerly → performance disaster."}),e.jsxs("li",{children:["❌ Modifying collection while iterating → ",e.jsx("code",{children:"ConcurrentModificationException"}),"."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsxs("p",{className:"text-indigo-600 dark:text-indigo-400 font-semibold",children:["✅ Mini Checklist: Decide which side is owner (the one with foreign key). Use ",e.jsx("code",{children:"mappedBy"})," on the inverse side. Default to LAZY. Test bidirectional synchronization with helper methods."]})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Designing a library system for ",e.jsx("strong",{children:"Barrackpore Town Library"}),". A ",e.jsx("code",{children:"Member"})," can borrow many ",e.jsx("code",{children:"Book"}),"s, but a book can be borrowed by only one member at a time. What relationship is that? Is it unidirectional or bidirectional? How would you map the borrowing date? That's a many-to-many with extra attributes, so you'd need an intermediate entity ",e.jsx("code",{children:"BorrowRecord"}),"."]})]}),e.jsx(E,{title:"Relationship Mappings - Expert FAQs",questions:Q}),e.jsx("div",{className:"mt-12",children:e.jsx(S,{note:"📌 Relationships are often the hardest part for students. The key is to first draw the ER diagram on paper, then decide the owner side. I always tell them: 'The side that holds the foreign key is the owner, and it gets @JoinColumn. The other side has mappedBy.' Also, demonstrate the N+1 problem with a loop over students and accessing their courses – then show how JOIN FETCH solves it. Cascade should be used sparingly – ALL is dangerous."})})]})]})},ue=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})),U=`// SingleTable.java\r
import javax.persistence.*;\r
\r
@Entity\r
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)\r
@DiscriminatorColumn(name = "payment_type", discriminatorType = DiscriminatorType.STRING)\r
public abstract class Payment {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private Double amount;\r
    private LocalDate date;\r
}\r
\r
@Entity\r
@DiscriminatorValue("CC")\r
public class CreditCardPayment extends Payment {\r
    private String cardNumber;\r
    private String cardHolderName;\r
}\r
\r
@Entity\r
@DiscriminatorValue("CH")\r
public class ChequePayment extends Payment {\r
    private String chequeNumber;\r
    private String bankName;\r
}`,B=`// JoinedTable.java\r
import javax.persistence.*;\r
\r
@Entity\r
@Inheritance(strategy = InheritanceType.JOINED)\r
public abstract class Payment {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private Double amount;\r
}\r
\r
@Entity\r
@PrimaryKeyJoinColumn(name = "payment_id")\r
public class CreditCardPayment extends Payment {\r
    private String cardNumber;\r
}\r
\r
@Entity\r
@PrimaryKeyJoinColumn(name = "payment_id")\r
public class CashPayment extends Payment {\r
    // no extra fields\r
}`,W=`// TablePerClass.java\r
import javax.persistence.*;\r
\r
@Entity\r
@Inheritance(strategy = InheritanceType.TABLE_PER_CLASS)\r
public abstract class Payment {\r
    @Id @GeneratedValue  // WARNING: IDENTITY won't work across tables\r
    protected Long id;\r
    protected Double amount;\r
}\r
\r
@Entity\r
public class CreditCardPayment extends Payment {\r
    private String cardNumber;\r
}`,z=`// MappedSuperclass.java\r
import javax.persistence.*;\r
\r
@MappedSuperclass\r
public abstract class BaseEntity {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private LocalDateTime createdAt;\r
    private LocalDateTime updatedAt;\r
    \r
    @PrePersist\r
    protected void onCreate() { createdAt = LocalDateTime.now(); }\r
}\r
\r
@Entity\r
public class Student extends BaseEntity {\r
    private String name;\r
    // inherits id, createdAt, updatedAt fields in student table\r
}`,J=`// PolymorphicQueries.java\r
import org.hibernate.Session;\r
import java.util.List;\r
\r
public class PolymorphicQueries {\r
    public void demo(Session session) {\r
        // Returns all Payment subclasses: CreditCardPayment, ChequePayment, CashPayment\r
        List<Payment> allPayments = session.createQuery("FROM Payment", Payment.class).list();\r
        \r
        // Restrict to specific subtype\r
        List<CreditCardPayment> creditPayments = session.createQuery("FROM CreditCardPayment", CreditCardPayment.class).list();\r
        \r
        // Using TYPE operator\r
        List<Payment> onlyCreditAndCheque = session.createQuery(\r
            "FROM Payment p WHERE TYPE(p) IN (CreditCardPayment, ChequePayment)", Payment.class).list();\r
        \r
        // Downcasting in HQL\r
        List<String> cardNumbers = session.createQuery(\r
            "SELECT p.cardNumber FROM CreditCardPayment p", String.class).list();\r
    }\r
}`,_=[{question:"What are the four inheritance mapping strategies in JPA/Hibernate?",shortAnswer:"SINGLE_TABLE, JOINED, TABLE_PER_CLASS, and @MappedSuperclass (though the last is not a full inheritance strategy).",explanation:"SINGLE_TABLE: all classes in one table with discriminator. JOINED: each class has its own table, linked by FK. TABLE_PER_CLASS: each concrete class gets a table containing all fields. @MappedSuperclass: fields reused but no inheritance in DB.",hint:"Think of normalization vs performance.",level:"moderate",codeExample:"@Inheritance(strategy = InheritanceType.SINGLE_TABLE)"},{question:"What is the default inheritance strategy in JPA?",shortAnswer:"SINGLE_TABLE.",explanation:"If you don't specify @Inheritance, Hibernate/JPA defaults to SINGLE_TABLE. This may be surprising for those expecting separate tables.",hint:"Always explicitly declare the strategy you want.",level:"basic",codeExample:"@Entity // defaults to SINGLE_TABLE"},{question:"When would you use JOINED strategy over SINGLE_TABLE?",shortAnswer:"When the hierarchy has many columns that are mostly nullable, or when you need strict normalization and referential integrity.",explanation:"JOINED avoids wasted space and allows NOT NULL constraints on subtype columns. However, polymorphic queries require joins, which may be slower.",hint:"If you have many subtypes with very different fields, JOINED might be better.",level:"moderate",codeExample:"Use JOINED for statistics/audit logs where each subtype has distinct attributes."},{question:"Why is TABLE_PER_CLASS generally discouraged?",shortAnswer:"It leads to poor polymorphic query performance (UNION), ID generation conflicts, and duplicate data.",explanation:"Hibernate uses UNION queries for base class queries. Also, using IDENTITY generation across tables fails. TABLE_PER_CLASS is rarely the right choice.",hint:"Avoid unless you have a very specific reason like legacy schema.",level:"expert",codeExample:"// Polymorphic query generates UNION under the hood"},{question:"What is the purpose of @DiscriminatorColumn and @DiscriminatorValue?",shortAnswer:"They customize the discriminator column and values used in SINGLE_TABLE or JOINED strategies.",explanation:"By default, discriminator column is DTYPE with value = entity name. You can rename column and set custom values for each subclass.",hint:"Use @DiscriminatorValue to map legacy codes (e.g., 'CC' for CreditCard).",level:"moderate",codeExample:`@DiscriminatorColumn(name = "payment_type")
@DiscriminatorValue("CC")`},{question:"Can you query a @MappedSuperclass?",shortAnswer:"No, because it is not an entity. You can only query the concrete entity classes.",explanation:"@MappedSuperclass is just a template for fields. You cannot perform polymorphic queries on it. Use entity inheritance if you need polymorphism.",hint:"@MappedSuperclass = code reuse only, no polymorphism.",level:"moderate",codeExample:"// FROM BaseEntity is invalid"},{question:"How does the JOINED strategy store child rows?",shortAnswer:"Parent table contains common columns; child table contains extra columns and a foreign key referencing parent table's primary key.",explanation:"A row in parent is required for each child. Queries for a specific subtype join the two tables. @PrimaryKeyJoinColumn defines the FK.",hint:"Think of a normalized ER diagram.",level:"moderate",codeExample:`CREATE TABLE payment (id BIGINT PRIMARY KEY, amount DOUBLE)
CREATE TABLE credit_payment (payment_id BIGINT PRIMARY KEY, card_number VARCHAR)`},{question:"What is the 'TYPE' operator in HQL used for?",shortAnswer:"It filters results by the discriminator of the entity (subtype).",explanation:"Useful when you want only certain subclasses from a polymorphic query. Example: FROM Payment p WHERE TYPE(p) = CreditCardPayment",hint:"Alternative to querying the subclass directly.",level:"expert",codeExample:"FROM Animal a WHERE TYPE(a) IN (Dog, Cat)"},{question:"Can you change the inheritance strategy after deployment?",shortAnswer:"Generally no – schema migration would be complex and Hibernate doesn't support it automatically.",explanation:"Changing from SINGLE_TABLE to JOINED would require data migration scripts. Design carefully upfront.",hint:"Consider extensibility: JOINED is more flexible for adding subclasses.",level:"expert",codeExample:"Plan strategy early; avoid switching later."},{question:"What happens to discriminator column in JOINED strategy?",shortAnswer:"JOINED also uses a discriminator column by default (optional) to identify subtype without joining child tables.",explanation:"If you don't need it, you can disable with @DiscriminatorColumn(nullable=true) or set to false. Without it, Hibernate may join to find type.",hint:"Leaving discriminator can improve performance for base class queries.",level:"expert",codeExample:"@DiscriminatorColumn(required = false)"}],Y=()=>{const[t,x]=s.useState({intro:!1,single:!1,joined:!1,tablePerClass:!1,mappedSuperclass:!1,comparison:!1,checklist:!1}),f=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(c=>({...c,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(c=>f(c,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=s.useRef(null),m=s.useRef(null),h=s.useRef(null),p=s.useRef(null),y=s.useRef(null),u=s.useRef(null),g=s.useRef(null);return s.useEffect(()=>{const r=[a(d,"intro"),a(m,"single"),a(h,"joined"),a(p,"tablePerClass"),a(y,"mappedSuperclass"),a(u,"comparison"),a(g,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp { animation: none; opacity: 1; transform: translateY(0); }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:n("text-center mb-16 transition-all duration-700 ease-out",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-600 dark:from-pink-400 dark:to-rose-400",children:"Inheritance Mapping Strategies"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"Mapping object-oriented inheritance to relational tables"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"🧬"})," SINGLE_TABLE · JOINED · TABLE_PER_CLASS · @MappedSuperclass"]})]}),e.jsxs("div",{ref:d,className:n("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"📊"})," The Object-Relational Impedance Mismatch"]}),e.jsx("p",{className:"mb-3",children:"Relational databases don't support inheritance. Hibernate provides four strategies to map a class hierarchy (parent and child classes) to tables, each with trade-offs in performance, data normalization, and query complexity."}),e.jsx("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded",children:[e.jsx("strong",{children:"🎯 Example:"})," Payment abstract class with CreditCardPayment, CashPayment, ChequePayment subclasses."]})}),e.jsx("div",{className:"bg-pink-50 dark:bg-pink-900/20 p-4 rounded-xl mt-4 border-l-4 border-pink-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: ",e.jsx("strong",{children:"Barrackpore School Fee System"})," – different payment methods share common fields (amount, date) but have unique fields (cardNumber, chequeNumber). Choosing the right strategy impacts query speed and schema complexity."]})})]}),e.jsxs("div",{ref:m,className:n("mb-16",t.single?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📋 SINGLE_TABLE Strategy"}),e.jsx("p",{className:"mb-2",children:"One table for the entire hierarchy, with a discriminator column to identify the subtype."}),e.jsx(o,{fileModule:U,title:"SingleTable.java - @Inheritance(strategy = InheritanceType.SINGLE_TABLE)",highlightLines:[3,4,5,6,7,8,9,10]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:["✅ ",e.jsx("strong",{children:"Pros:"})," Fastest polymorphic queries, no joins."]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-2 rounded",children:["❌ ",e.jsx("strong",{children:"Cons:"})," Wasted space (nullable columns), column limits, not normalized."]})]})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.joined?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔗 JOINED Strategy"}),e.jsx("p",{className:"mb-2",children:"One table for the parent, separate tables for each child, linked by foreign key."}),e.jsx(o,{fileModule:B,title:"JoinedTable.java - @Inheritance(strategy = InheritanceType.JOINED)",highlightLines:[3,4,5,6,7,8]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:["✅ ",e.jsx("strong",{children:"Pros:"})," Normalized, no wasted columns, easy to add subtypes."]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-2 rounded",children:["❌ ",e.jsx("strong",{children:"Cons:"})," Joins required for queries (slower for large hierarchies)."]})]})]}),e.jsxs("div",{ref:p,className:n("mb-16",t.tablePerClass?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📁 TABLE_PER_CLASS Strategy"}),e.jsx("p",{className:"mb-2",children:"Each concrete class has its own table, containing all fields (including inherited). Parent table not created."}),e.jsx(o,{fileModule:W,title:"TablePerClass.java - @Inheritance(strategy = InheritanceType.TABLE_PER_CLASS)",highlightLines:[3,4,5,6]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:["✅ ",e.jsx("strong",{children:"Pros:"})," No joins, each table independent."]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-2 rounded",children:["❌ ",e.jsx("strong",{children:"Cons:"})," Polymorphic queries use UNION (slow), duplicate columns across tables, ID generation issues."]})]})]}),e.jsxs("div",{ref:y,className:n("mb-16",t.mappedSuperclass?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🧩 @MappedSuperclass (Shared fields, no inheritance in DB)"}),e.jsx("p",{className:"mb-2",children:"Parent is not an entity; its fields are copied into child entity tables. No polymorphic queries."}),e.jsx(o,{fileModule:z,title:"MappedSuperclass.java - Reusable fields but no relationship",highlightLines:[3,4,5,6,7,8,9]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"⚠️ Use when you just want common fields (like id, createdAt, updatedAt) without inheritance behavior. No @Inheritance annotation needed."})]}),e.jsxs("div",{ref:u,className:n("mb-16 overflow-x-auto",t.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📊 Strategy Comparison"}),e.jsxs("table",{className:"min-w-full text-sm bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-left",children:"Strategy"}),e.jsx("th",{className:"p-3 text-left",children:"Tables"}),e.jsx("th",{className:"p-3 text-left",children:"Columns"}),e.jsx("th",{className:"p-3 text-left",children:"Polymorphic Query"}),e.jsx("th",{className:"p-3 text-left",children:"Best For"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-600",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3 font-medium",children:"SINGLE_TABLE"}),e.jsx("td",{children:"1"}),e.jsx("td",{children:"All fields + discriminator"}),e.jsx("td",{children:"Fast, no join"}),e.jsx("td",{children:"Small hierarchies, few nullable columns"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3 font-medium",children:"JOINED"}),e.jsx("td",{children:"N+1 (N = subclasses)"}),e.jsx("td",{children:"Normalized"}),e.jsx("td",{children:"Joins required"}),e.jsx("td",{children:"Normalized schema, many subtypes"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3 font-medium",children:"TABLE_PER_CLASS"}),e.jsx("td",{children:"1 per concrete class"}),e.jsx("td",{children:"All fields duplicated"}),e.jsx("td",{children:"UNION queries"}),e.jsx("td",{children:"Rarely used – avoid"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3 font-medium",children:"@MappedSuperclass"}),e.jsx("td",{children:"As per children"}),e.jsx("td",{children:"Fields copied"}),e.jsx("td",{children:"None (no polymorphism)"}),e.jsx("td",{children:"Shared fields without inheritance"})]})]})]})]}),e.jsxs("div",{ref:u,className:n("mb-16",t.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔍 Polymorphic Queries"}),e.jsx(o,{fileModule:J,title:"PolymorphicQueries.java - Querying the base class returns all subtypes",highlightLines:[8,9,10,11,12,13]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:'✅ HQL "FROM Payment" returns CreditCardPayment, CashPayment, ChequePayment objects. No special syntax needed.'})]}),e.jsxs("div",{ref:g,className:n("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",t.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.8s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"SINGLE_TABLE"})," is the default and usually the best for most applications due to performance."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"@DiscriminatorColumn"})," and ",e.jsx("code",{children:"@DiscriminatorValue"})," to customize discriminator."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"JOINED"})," is good for deep hierarchies or when subtypes have many unique fields and nulls are undesirable."]}),e.jsxs("li",{children:["🔹 Avoid ",e.jsx("strong",{children:"TABLE_PER_CLASS"})," – it causes issues with identity generation and polymorphic queries use UNION which is slow."]}),e.jsxs("li",{children:["🔹 For pure code reuse without persistence behavior, use ",e.jsx("code",{children:"@MappedSuperclass"})," (e.g., common audit fields)."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ Forgetting ",e.jsx("code",{children:"@Inheritance"})," annotation – defaults to SINGLE_TABLE, but you must know that."]}),e.jsx("li",{children:'❌ Not specifying discriminator column for SINGLE_TABLE – Hibernate uses default "DTYPE".'}),e.jsxs("li",{children:["❌ Using TABLE_PER_CLASS with ",e.jsx("code",{children:"@GeneratedValue(strategy = IDENTITY)"})," – doesn't work properly across tables."]}),e.jsxs("li",{children:["❌ Querying base class and getting all subtypes when you only wanted one type – use ",e.jsx("code",{children:"TYPE"})," operator."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-pink-600 dark:text-pink-400 font-semibold",children:"✅ Mini Checklist: Choose strategy based on normalization vs performance. SINGLE_TABLE for most cases. JOINED for strict normalization. Avoid TABLE_PER_CLASS. Use @MappedSuperclass for shared fields only."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:`You have a class hierarchy: Vehicle (abstract) → Car, Bike, Truck. Car has 'doorCount', Bike has 'hasGear', Truck has 'loadCapacity'. Which strategy avoids many nullable columns? Which strategy gives fastest query for "SELECT * FROM Vehicle"? Which strategy would you choose if you expect many new subclasses?`})]}),e.jsx(E,{title:"Inheritance Mapping - Expert FAQs",questions:_}),e.jsx("div",{className:"mt-12",children:e.jsx(S,{note:"🧬 Inheritance mapping confuses students because databases don't inherit. I use an analogy: SINGLE_TABLE is like a spreadsheet with many empty cells; JOINED is like a relational database with foreign keys; TABLE_PER_CLASS is like separate Excel files for each subtype. Always demonstrate the SQL generated for each strategy – that clarifies the trade-offs. For <strong>Ichapur School</strong> payment system, I'd start with SINGLE_TABLE until nullable columns become a problem."})})]})]})},me=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),G=`// FirstLevelCache.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
\r
public class FirstLevelCache {\r
    public static void main(String[] args) {\r
        SessionFactory factory = SessionFactoryProvider.getFactory();\r
        Session session = factory.openSession();\r
        \r
        // First get() executes SQL\r
        Student s1 = session.get(Student.class, 1L);\r
        \r
        // Second get() within same session – no SQL, cached\r
        Student s2 = session.get(Student.class, 1L);\r
        \r
        System.out.println(s1 == s2); // true (same object identity)\r
        \r
        // Clear the cache\r
        session.clear(); // or session.evict(s1)\r
        Student s3 = session.get(Student.class, 1L); // SQL again\r
        \r
        session.close();\r
    }\r
}`,V=`// SecondLevelCacheCfg.java\r
import org.hibernate.annotations.Cache;\r
import org.hibernate.annotations.CacheConcurrencyStrategy;\r
import javax.persistence.*;\r
\r
@Entity\r
@Cacheable  // JPA annotation to indicate entity is cacheable\r
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE) // Hibernate specific\r
public class Student {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    // ...\r
}\r
\r
// Usage in code: second-level caches across sessions\r
Session session1 = factory.openSession();\r
Student s1 = session1.get(Student.class, 1L); // SQL\r
session1.close();\r
\r
Session session2 = factory.openSession();\r
Student s2 = session2.get(Student.class, 1L); // From cache, no SQL\r
session2.close();`,Z=`// QueryCache.java\r
import org.hibernate.Session;\r
import org.hibernate.query.Query;\r
import java.util.List;\r
\r
public class QueryCacheDemo {\r
    public void demo(Session session) {\r
        // Enable query cache (requires second-level cache enabled)\r
        Query<Student> query = session.createQuery("FROM Student s WHERE s.city = :city", Student.class);\r
        query.setParameter("city", "Barrackpore");\r
        query.setCacheable(true);  // cache this query\r
        query.setCacheRegion("student.byCity"); // optional named region\r
        List<Student> result = query.list();\r
        \r
        // Second execution with same parameters\r
        Query<Student> query2 = session.createQuery("FROM Student s WHERE s.city = :city", Student.class);\r
        query2.setParameter("city", "Barrackpore");\r
        query2.setCacheable(true);\r
        List<Student> result2 = query2.list(); // From query cache (IDs), then entities from 2LC\r
    }\r
}`,K=`// Cache settings in hibernate.cfg.xml (shown as Java comment)\r
/*\r
<hibernate-configuration>\r
  <session-factory>\r
    <!-- Enable second-level cache -->\r
    <property name="hibernate.cache.use_second_level_cache">true</property>\r
    <property name="hibernate.cache.region.factory_class">\r
        org.hibernate.cache.ehcache.EhCacheRegionFactory\r
    </property>\r
    <!-- Enable query cache -->\r
    <property name="hibernate.cache.use_query_cache">true</property>\r
    <!-- Stats for monitoring -->\r
    <property name="hibernate.generate_statistics">true</property>\r
  </session-factory>\r
</hibernate-configuration>\r
*/`,X=`<?xml version="1.0" encoding="UTF-8"?>\r
<ehcache xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\r
         xsi:noNamespaceSchemaLocation="http://ehcache.org/ehcache.xsd">\r
    \r
    <!-- Default cache configuration -->\r
    <defaultCache\r
        maxEntriesLocalHeap="10000"\r
        eternal="false"\r
        timeToIdleSeconds="300"\r
        timeToLiveSeconds="600"\r
        overflowToDisk="false"\r
        statistics="true"/>\r
    \r
    <!-- Specific cache regions -->\r
    <cache name="com.school.model.Student"\r
           maxEntriesLocalHeap="2000"\r
           eternal="false"\r
           timeToLiveSeconds="3600"/>\r
    \r
    <cache name="student.byCity"\r
           maxEntriesLocalHeap="500"\r
           eternal="false"\r
           timeToLiveSeconds="1800"/>\r
</ehcache>`,$=[{question:"What is the first-level cache in Hibernate?",shortAnswer:"A session-scoped cache that stores entities retrieved during a session; enabled by default.",explanation:"It ensures that within the same session, the same entity is not loaded twice. It is mandatory and cannot be disabled.",hint:"Try loading the same entity twice in one session – watch SQL count.",level:"basic",codeExample:`session.get(Student.class, 1L); // SQL
session.get(Student.class, 1L); // from cache`},{question:"How do you enable second-level cache?",shortAnswer:"Set hibernate.cache.use_second_level_cache=true, specify cache region factory, and annotate entities with @Cacheable.",explanation:"Also need a cache provider like Ehcache in classpath. Optionally use @Cache to set concurrency strategy.",hint:"Don't forget to add ehcache.xml configuration file.",level:"moderate",codeExample:"@Entity @Cacheable @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)"},{question:"When would you use READ_WRITE vs READ_ONLY cache concurrency?",shortAnswer:"READ_ONLY for immutable entities (no updates); READ_WRITE for entities that are occasionally updated.",explanation:"READ_ONLY has no overhead but throws exception on update. READ_WRITE uses soft locks for transaction isolation.",hint:"Use READ_ONLY for reference data like country codes.",level:"expert",codeExample:"@Cache(usage = CacheConcurrencyStrategy.READ_ONLY)"},{question:"Does second-level cache work across multiple Sessions?",shortAnswer:"Yes, that's its purpose – shared across sessions in the same SessionFactory.",explanation:"When one session loads an entity, subsequent sessions can retrieve it from the cache without hitting the database.",hint:"Close a session, open a new one – see if SQL repeats.",level:"moderate",codeExample:`Session s1 = factory.openSession(); s1.get(...); s1.close();
Session s2 = factory.openSession(); s2.get(...); // from 2LC`},{question:"What is the purpose of query cache?",shortAnswer:"Caches the result set (identifiers) of queries, avoiding repeated query execution.",explanation:"Query cache stores the IDs of returned entities. When query repeats, it retrieves IDs from cache then fetches entities from second-level cache.",hint:"Query cache alone without 2LC is ineffective – it only caches IDs.",level:"moderate",codeExample:"query.setCacheable(true);"},{question:"How do you invalidate second-level cache programmatically?",shortAnswer:"Use sessionFactory.getCache().evictEntity(Student.class, id) or evictAll().",explanation:"Useful after bulk updates or external database changes. You can evict specific entities, collections, or entire regions.",hint:"Call this after native SQL updates.",level:"expert",codeExample:"sessionFactory.getCache().evictEntityRegion(Student.class);"},{question:"What is the default cache concurrency strategy?",shortAnswer:"None – you must specify it with @Cache, otherwise entity is not cached even if @Cacheable is present.",explanation:"JPA's @Cacheable enables caching but Hibernate needs @Cache with usage strategy to actually store data.",hint:"Missing @Cache causes no second-level caching even with properties set.",level:"expert",codeExample:`@Cacheable
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)`},{question:"How does Hibernate handle updates to cached entities?",shortAnswer:"When an entity is updated, Hibernate evicts it from second-level cache (or updates depending on strategy).",explanation:"For READ_WRITE, the cache entry is updated. For others, it's invalidated. Query cache is also invalidated if any entity in its result set changes.",hint:"Check if query cache still returns stale data after update – it should be invalidated.",level:"expert",codeExample:"// update automatically evicts/updates 2LC"},{question:"Can you use query cache without second-level cache?",shortAnswer:"Yes, but it's not recommended – it caches only IDs, leading to many individual selects.",explanation:"Without 2LC, the IDs are cached, but each entity still requires a database hit. You enable both for maximum benefit.",hint:"Enable both or neither.",level:"moderate",codeExample:"without 2LC: cache hits IDs but then N queries for each entity."},{question:"What are the limitations of first-level cache?",shortAnswer:"It's session-scoped, not shared; cleared when session closes; can cause memory issues if too many objects loaded.",explanation:"It's automatic but not suitable for cross-session sharing. Also, it doesn't cache queries or collections by default.",hint:"Use it for repeat reads in same transaction, not across requests.",level:"basic",codeExample:"Session ends → cache lost."}],ee=()=>{const[t,x]=s.useState({intro:!1,firstLevel:!1,secondLevel:!1,queryCache:!1,config:!1,comparison:!1,checklist:!1}),f=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(c=>({...c,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(c=>f(c,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=s.useRef(null),m=s.useRef(null),h=s.useRef(null),p=s.useRef(null),y=s.useRef(null),u=s.useRef(null),g=s.useRef(null);return s.useEffect(()=>{const r=[a(d,"intro"),a(m,"firstLevel"),a(h,"secondLevel"),a(p,"queryCache"),a(y,"config"),a(u,"comparison"),a(g,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp { animation: none; opacity: 1; transform: translateY(0); }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:n("text-center mb-16 transition-all duration-700 ease-out",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400",children:"Caching in Hibernate"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"First-Level, Second-Level, and Query Cache – Supercharge Your Performance"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"⚡"})," Session Cache · Shared Cache · Query Result Cache"]})]}),e.jsxs("div",{ref:d,className:n("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"🚀"})," Why Cache?"]}),e.jsx("p",{className:"mb-3",children:"Database access is expensive. Caching reduces the number of SQL queries sent to the database, dramatically improving application performance. Hibernate provides three levels of caching:"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded text-center",children:[e.jsx("strong",{children:"📦 First-Level Cache"}),e.jsx("br",{}),"Session-scoped, mandatory"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded text-center",children:[e.jsx("strong",{children:"🗄️ Second-Level Cache"}),e.jsx("br",{}),"SessionFactory-scoped, optional"]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800 p-3 rounded text-center",children:[e.jsx("strong",{children:"🔍 Query Cache"}),e.jsx("br",{}),"Caches query results + identifiers"]})]}),e.jsx("div",{className:"bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-xl mt-4 border-l-4 border-cyan-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: At ",e.jsx("strong",{children:"Shyamnagar College"}),", the student list is requested hundreds of times per minute. With second-level cache, the database is hit only once every minute. Response time drops from 200ms to 5ms."]})})]}),e.jsxs("div",{ref:m,className:n("mb-16",t.firstLevel?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📦 First-Level Cache (Session Cache)"}),e.jsx("p",{className:"mb-2",children:"Enabled by default, cannot be disabled. Lives within a single Session. Automatically caches entities retrieved during that session."}),e.jsx(o,{fileModule:G,title:"FirstLevelCache.java - Same entity, same session",highlightLines:[9,10,11,12]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-3 text-sm",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-2 rounded",children:["✅ ",e.jsx("strong",{children:"Pros:"})," Guarantee of repeatable read, no configuration."]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-2 rounded",children:["❌ ",e.jsx("strong",{children:"Limitation:"})," Cleared when session closes, not shared."]})]})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.secondLevel?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🗄️ Second-Level Cache (SessionFactory Cache)"}),e.jsx("p",{className:"mb-2",children:"Shared across sessions. Must be explicitly configured with a cache provider (Ehcache, Hazelcast, Infinispan). Entities must be annotated with @Cacheable."}),e.jsx(o,{fileModule:V,title:"SecondLevelCacheCfg.java - Enabling and using second-level cache",highlightLines:[5,6,7,8,9,10,11]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"🔧 Cache concurrency strategies: READ_ONLY, NONSTRICT_READ_WRITE, READ_WRITE, TRANSACTIONAL."})]}),e.jsxs("div",{ref:p,className:n("mb-16",t.queryCache?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔍 Query Cache"}),e.jsx("p",{className:"mb-2",children:"Caches the result set of HQL/JPQL queries (store identifiers). Works together with second-level cache. Must be enabled separately."}),e.jsx(o,{fileModule:Z,title:"QueryCache.java - Caching query results",highlightLines:[8,9,10,11,12,13]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded mt-3 text-sm",children:[e.jsx("strong",{children:"⚠️ Warning:"})," Query cache invalidated when any entity in the result set changes. Use only for read-mostly data."]})]}),e.jsxs("div",{ref:y,className:n("mb-16",t.config?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"⚙️ Configuration & Ehcache Setup"}),e.jsx(o,{fileModule:K,title:"hibernate.cfg.xml - Cache properties",highlightLines:[8,9,10,11,12,13,14]}),e.jsx(o,{fileModule:X,title:"ehcache.xml - Cache region configuration",highlightLines:[5,6,7,8,9,10]})]}),e.jsxs("div",{ref:u,className:n("mb-16 overflow-x-auto",t.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📊 Cache Comparison"}),e.jsxs("table",{className:"min-w-full text-sm bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-left",children:"Feature"}),e.jsx("th",{className:"p-3 text-left",children:"First-Level"}),e.jsx("th",{className:"p-3 text-left",children:"Second-Level"}),e.jsx("th",{className:"p-3 text-left",children:"Query Cache"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-600",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3",children:"Scope"}),e.jsx("td",{children:"Session"}),e.jsx("td",{children:"SessionFactory"}),e.jsx("td",{children:"SessionFactory"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3",children:"Mandatory"}),e.jsx("td",{children:"Yes"}),e.jsx("td",{children:"No"}),e.jsx("td",{children:"No"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3",children:"Caches"}),e.jsx("td",{children:"Entities"}),e.jsx("td",{children:"Entities, Collections"}),e.jsx("td",{children:"Query results (IDs)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3",children:"Cache provider"}),e.jsx("td",{children:"Hibernate internal"}),e.jsx("td",{children:"Ehcache, Hazelcast, etc."}),e.jsx("td",{children:"Same as 2LC"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50",children:[e.jsx("td",{className:"p-3",children:"Eviction"}),e.jsx("td",{children:"session.clear() / evict()"}),e.jsx("td",{children:"Cache region manager"}),e.jsx("td",{children:"Automatic on update"})]})]})]})]}),e.jsxs("div",{ref:g,className:n("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",t.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"First-level cache is automatic"})," – use it to avoid repeated queries in same transaction."]}),e.jsxs("li",{children:["🔹 Enable second-level cache ",e.jsx("strong",{children:"only for read-mostly entities"})," (reference data, lookup tables). Avoid caching frequently updated entities."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"READ_WRITE"})," strategy for entities that are updated but still benefit from caching; ",e.jsx("code",{children:"READ_ONLY"})," for immutable data."]}),e.jsx("li",{children:"🔹 Query cache works best for queries that are executed with same parameters and whose tables change rarely."}),e.jsxs("li",{children:["🔹 Monitor cache hit rates using ",e.jsx("code",{children:"Statistics"})," API. If hit rate is low, caching may hurt performance."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ Expecting second-level cache to work without ",e.jsx("code",{children:"@Cacheable"})," or configuration."]}),e.jsx("li",{children:"❌ Using query cache without second-level cache – only caches IDs, then hits DB for each entity anyway."}),e.jsx("li",{children:"❌ Caching entities that are frequently updated – cache invalidation overhead."}),e.jsxs("li",{children:["❌ Forgetting to define ",e.jsx("code",{children:"ehcache.xml"})," or missing cache provider library."]}),e.jsxs("li",{children:["❌ Overriding ",e.jsx("code",{children:"equals/hashCode"})," incorrectly causing cache misses."]})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-blue-600 dark:text-blue-400 font-semibold",children:"✅ Mini Checklist: Ensure cache provider is in classpath. Annotate entities with @Cacheable and @Cache. Enable second-level cache in cfg.xml. For query cache, call setCacheable(true). Use read-only for reference data."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["Your school management system has a ",e.jsx("code",{children:"Student"})," entity that is updated rarely (address changes once a year) and queried thousands of times a day. Which caching levels would you apply? What about ",e.jsx("code",{children:"Attendance"})," recorded daily – should it be cached? Why?"]})]}),e.jsx(E,{title:"Hibernate Caching - Expert FAQs",questions:$}),e.jsx("div",{className:"mt-12",children:e.jsx(S,{note:"💾 Caching is a double-edged sword. I've seen developers enable second-level cache for everything then wonder why updates don't show. Rule of thumb: 'read more, write less' data benefits most. Demo: show SQL logs with 1st-level cache (2 gets → 1 SQL). Then show 2nd-level across sessions. Then show query cache on a complex report. Students love seeing the performance jump!"})})]})]})},pe=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),te=`// LazyVsEagerEntity.java\r
import javax.persistence.*;\r
import java.util.List;\r
\r
@Entity\r
public class Student {\r
    @Id @GeneratedValue\r
    private Long id;\r
    private String name;\r
    \r
    // LAZY is default for @OneToMany\r
    @OneToMany(mappedBy = "student", fetch = FetchType.LAZY)\r
    private List<Course> courses;  // Default LAZY\r
    \r
    // EAGER override – use with caution\r
    @OneToMany(mappedBy = "student", fetch = FetchType.EAGER)\r
    private List<Address> addresses;  // Always loads with student\r
}\r
\r
@Entity\r
public class Course {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    // @ManyToOne defaults to EAGER\r
    @ManyToOne(fetch = FetchType.LAZY)  // Override to LAZY\r
    private Student student;\r
}`,se=`// LazyLoadingDemo.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
\r
public class LazyLoadingDemo {\r
    public static void main(String[] args) {\r
        SessionFactory factory = SessionFactoryProvider.getFactory();\r
        Session session = factory.openSession();\r
        \r
        Student student = session.get(Student.class, 1L);\r
        // At this point, courses are NOT loaded (proxy)\r
        \r
        System.out.println(student.getName());  // already loaded, no SQL for courses\r
        \r
        // Accessing lazy collection triggers SQL\r
        List<Course> courses = student.getCourses();  // SELECT courses...\r
        System.out.println(courses.size());\r
        \r
        session.close();\r
    }\r
}`,ne=`// LazyInitializationException.java\r
import org.hibernate.Session;\r
import org.hibernate.SessionFactory;\r
\r
public class LazyInitializationExceptionDemo {\r
    public static void main(String[] args) {\r
        SessionFactory factory = SessionFactoryProvider.getFactory();\r
        Student student;\r
        \r
        Session session = factory.openSession();\r
        student = session.get(Student.class, 1L);\r
        session.close();  // session closed\r
        \r
        // LazyInitializationException thrown here\r
        List<Course> courses = student.getCourses();  // 💥 Exception!\r
        // Cannot access lazy association outside session\r
    }\r
}`,ae=`// JoinFetchExample.java\r
import org.hibernate.Session;\r
import org.hibernate.query.Query;\r
import java.util.List;\r
\r
public class JoinFetchExample {\r
    public List<Student> getStudentsWithCourses() {\r
        Session session = factory.openSession();\r
        try {\r
            Query<Student> query = session.createQuery(\r
                "SELECT DISTINCT s FROM Student s JOIN FETCH s.courses", Student.class);\r
            return query.list();  // courses loaded in same query\r
        } finally {\r
            session.close();\r
        }\r
        // No LazyInitializationException when accessing courses outside session\r
    }\r
}`,re=`// BatchFetching.java\r
import org.hibernate.annotations.BatchSize;\r
import javax.persistence.*;\r
import java.util.List;\r
\r
@Entity\r
public class Student {\r
    @Id @GeneratedValue\r
    private Long id;\r
    \r
    @OneToMany(mappedBy = "student", fetch = FetchType.LAZY)\r
    @BatchSize(size = 10)  // Load up to 10 collections in one query\r
    private List<Course> courses;\r
}\r
\r
// With @BatchSize, loading 20 students' courses may execute only 2 queries instead of 20.`,ie=[{question:"What is the default fetch type for @OneToMany in JPA?",shortAnswer:"LAZY.",explanation:"Collections are by default lazy to avoid performance issues. Subclass-specific Hibernate also defaults to LAZY for @ManyToMany.",hint:"ManyToOne is EAGER by default, not OneToMany.",level:"basic",codeExample:'@OneToMany(mappedBy = "student") // LAZY by default'},{question:"What is the default fetch type for @ManyToOne?",shortAnswer:"EAGER.",explanation:"Single-valued associations default to eager loading. Override with fetch = FetchType.LAZY if not always needed.",hint:"Many side of one-to-many defaults to EAGER.",level:"basic",codeExample:"@ManyToOne(fetch = FetchType.LAZY) // override to LAZY"},{question:"Explain LazyInitializationException and how to fix it.",shortAnswer:"Exception thrown when accessing a lazy association after the session is closed. Fix by initializing before session close (JOIN FETCH, calling size(), DTO, or keeping session open).",explanation:"Common in web apps where you load entity in service layer (session closed) then try to access lazy data in view layer.",hint:"Use JOIN FETCH or entity graphs.",level:"moderate",codeExample:`session.close();
student.getCourses().size(); // throws`},{question:"What is the N+1 query problem in the context of lazy loading?",shortAnswer:"Fetching N parent entities triggers N additional queries for each's lazy collection when accessed.",explanation:"Example: 10 students, each with courses. After loading students, accessing each student.getCourses() issues 10 separate queries.",hint:"JOIN FETCH solves N+1.",level:"moderate",codeExample:`List<Student> students = session.createQuery("FROM Student").list();
for(Student s: students) { s.getCourses().size(); } // N extra queries`},{question:"What is a Hibernate proxy?",shortAnswer:"A runtime-generated subclass of an entity used to implement lazy loading.",explanation:"When you load an entity with lazy associations, Hibernate returns a proxy for those associations. First access triggers DB load.",hint:"Check class name of lazy association – ends with $$_jvst...",level:"moderate",codeExample:"System.out.println(student.getCourses().getClass()); // Proxy class"},{question:"How does JOIN FETCH differ from EAGER fetch type?",shortAnswer:"JOIN FETCH is query-specific; EAGER is configured on mapping and applies to all queries.",explanation:"JOIN FETCH is more flexible – you can decide per query whether to load an association. EAGER is global and may cause performance issues.",hint:"Prefer JOIN FETCH over EAGER.",level:"expert",codeExample:`FROM Student s JOIN FETCH s.courses // one query
// vs
@OneToMany(fetch = EAGER) // always`},{question:"What is the 'Open Session in View' pattern? Pros and cons?",shortAnswer:"Keeps Hibernate session open during view rendering to allow lazy loading. Pros: avoids LazyInitializationException. Cons: holds DB connections longer, can cause N+1 queries.",explanation:"In Spring, spring.jpa.open-in-view=true. Useful for simple apps but can be problematic under load.",hint:"Use DTOs or JOIN FETCH instead.",level:"expert",codeExample:"spring.jpa.open-in-view=true // default in many Spring Boot versions"},{question:"Can you mix lazy and eager in the same entity?",shortAnswer:"Yes, each association has its own fetch type. But beware of cartesian products.",explanation:"If you have multiple eager collections, Hibernate may create a cartesian product. Prefer lazy for collections.",hint:"Two EAGER collections → large result set.",level:"moderate",codeExample:`@OneToMany(fetch = EAGER) List<Course> courses;
@OneToMany(fetch = EAGER) List<Address> addresses; // danger`},{question:"What is the @BatchSize annotation used for?",shortAnswer:"Load lazy collections in batches, reducing the N+1 problem.",explanation:"Instead of one query per collection, Hibernate loads multiple collections in one query using IN clause.",hint:"@BatchSize on collection field or class level.",level:"expert",codeExample:`@BatchSize(size = 10)
private List<Course> courses;`},{question:"How can you initialize a lazy collection programmatically?",shortAnswer:"Call Hibernate.initialize(collection) or collection.size() within an open session.",explanation:"Hibernate.initialize(collection) forces loading. Also works for proxies.",hint:"Useful before closing session if you need the data.",level:"moderate",codeExample:"Hibernate.initialize(student.getCourses());"}],oe=()=>{const[t,x]=s.useState({intro:!1,concepts:!1,lazyDemo:!1,exception:!1,solutions:!1,comparison:!1,checklist:!1}),f=(r,i)=>{r.forEach(l=>{l.isIntersecting&&x(c=>({...c,[i]:!0}))})},a=(r,i)=>{if(!r.current)return;const l=new IntersectionObserver(c=>f(c,i),{threshold:.2,rootMargin:"0px 0px -50px 0px"});return l.observe(r.current),l},d=s.useRef(null),m=s.useRef(null),h=s.useRef(null),p=s.useRef(null),y=s.useRef(null),u=s.useRef(null),g=s.useRef(null);return s.useEffect(()=>{const r=[a(d,"intro"),a(m,"concepts"),a(h,"lazyDemo"),a(p,"exception"),a(y,"solutions"),a(u,"comparison"),a(g,"checklist")];return()=>r.forEach(i=>i&&i.disconnect())},[]),e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 font-sans leading-relaxed",children:[e.jsx("style",{children:`
    @keyframes fadeSlideUp {
      0% { opacity: 0; transform: translateY(20px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .animate-fadeSlideUp {
      animation: fadeSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .animate-fadeSlideUp { animation: none; opacity: 1; transform: translateY(0); }
    }
  `}),e.jsxs("div",{className:"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16",children:[e.jsxs("div",{ref:d,className:n("text-center mb-16 transition-all duration-700 ease-out",t.intro?"animate-fadeSlideUp":"opacity-0 translate-y-8"),children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-amber-600 dark:from-yellow-400 dark:to-amber-400",children:"Lazy Loading vs Eager Loading"}),e.jsx("p",{className:"text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto",children:"When to load associations – performance and the infamous LazyInitializationException"}),e.jsxs("div",{className:"mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 text-sm",children:[e.jsx("span",{className:"font-mono",children:"⏳"})," LAZY · EAGER · JOIN FETCH · N+1 · Proxy"]})]}),e.jsxs("div",{ref:m,className:n("mb-16 bg-white/60 dark:bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl",t.concepts?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.1s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-4 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"⚖️"})," Lazy vs Eager – The Performance Trade-off"]}),e.jsxs("p",{className:"mb-3",children:[e.jsx("strong",{children:"Lazy Loading"})," delays fetching an association until it's actually accessed. ",e.jsx("strong",{children:"Eager Loading"})," fetches the association immediately (via join or separate select). Hibernate defaults: ",e.jsx("code",{children:"@OneToMany"})," and ",e.jsx("code",{children:"@ManyToMany"})," are LAZY; ",e.jsx("code",{children:"@ManyToOne"})," and ",e.jsx("code",{children:"@OneToOne"})," are EAGER (unless overridden)."]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-3 rounded",children:[e.jsx("strong",{children:"⏳ LAZY (default for collections)"}),e.jsx("br",{}),"✅ Saves memory and time if association is not used.",e.jsx("br",{}),"❌ LazyInitializationException if accessed outside session."]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-900/20 p-3 rounded",children:[e.jsx("strong",{children:"⚡ EAGER (default for single-valued)"}),e.jsx("br",{}),"✅ Data always ready, no proxy issues.",e.jsx("br",{}),"❌ Can lead to N+1 queries or cartesian products if misused."]})]}),e.jsx("div",{className:"bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl mt-4 border-l-4 border-yellow-500",children:e.jsxs("p",{className:"italic",children:["✨ Real-world: At ",e.jsx("strong",{children:"Naihati College"}),", loading a Student with 10 Courses – if you never access courses, lazy loading saves 10 queries. But if you ALWAYS need courses, eager loading might be better. The classic trade-off."]})})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.lazyDemo?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.2s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"📦 Mapping LAZY and EAGER"}),e.jsx(o,{fileModule:te,title:"LazyVsEagerEntity.java - Configuring fetch types",highlightLines:[6,7,8,9,10,11,12]}),e.jsxs("div",{className:"bg-gray-100 dark:bg-gray-800/60 p-3 rounded mt-3 text-sm",children:[e.jsx("strong",{children:"💡 Rule:"})," Collections should be LAZY (default). Override to EAGER only if you always need them and the data size is small. For many-to-one, consider explicit LAZY if you often load entities without needing the parent."]})]}),e.jsxs("div",{ref:h,className:n("mb-16",t.lazyDemo?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.3s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🔍 How LAZY Loading Works (Proxy Pattern)"}),e.jsx(o,{fileModule:se,title:"LazyLoadingDemo.java - Proxy objects and SQL timing",highlightLines:[8,9,10,11,12]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:"📌 Hibernate returns a proxy (subclass of entity) for lazy associations. The first access triggers a database query."})]}),e.jsxs("div",{ref:p,className:n("mb-16",t.exception?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.4s"},children:[e.jsxs("h2",{className:"text-2xl font-semibold mb-3 flex items-center gap-2",children:[e.jsx("span",{className:"text-3xl",children:"⚠️"})," The Infamous LazyInitializationException"]}),e.jsx(o,{fileModule:ne,title:"LazyInitializationException.java - What happens when session is closed",highlightLines:[9,10,11,12,13,14]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-900/20 p-3 rounded mt-3",children:[e.jsx("strong",{children:"Why it happens:"})," You try to access a lazy association after the Hibernate session is closed. The proxy cannot fetch data because the database connection is gone."]})]}),e.jsxs("div",{ref:y,className:n("mb-16",t.solutions?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.5s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-3",children:"🛠️ Solutions to LazyInitializationException"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg p-4 shadow",children:[e.jsx("h3",{className:"font-bold text-blue-600",children:"1. JOIN FETCH"}),e.jsx("p",{children:"Initialize lazy associations in the query."}),e.jsx(o,{fileModule:ae,title:"JoinFetchExample.java - Using JOIN FETCH",highlightLines:[8,9]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg p-4 shadow",children:[e.jsx("h3",{className:"font-bold text-blue-600",children:"2. Open Session in View (OSIV)"}),e.jsx("p",{children:"Keep session open during view rendering (Spring: spring.jpa.open-in-view=true). Controversial because it holds DB connections."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg p-4 shadow",children:[e.jsx("h3",{className:"font-bold text-blue-600",children:"3. Batch Fetching"}),e.jsx("p",{children:"Load collections in batches to reduce N+1."}),e.jsx(o,{fileModule:re,title:"BatchFetching.java - @BatchSize annotation",highlightLines:[5,6]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-lg p-4 shadow",children:[e.jsx("h3",{className:"font-bold text-blue-600",children:"4. DTO Projection"}),e.jsx("p",{children:"Select only needed fields, avoid lazy loading altogether."}),e.jsx("code",{className:"text-sm",children:"SELECT new StudentDTO(s.id, s.name, c.title) FROM Student s JOIN s.courses c"})]})]})]}),e.jsxs("div",{ref:u,className:n("mb-16 overflow-x-auto",t.comparison?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.6s"},children:[e.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"📊 LAZY vs EAGER – Comparison"}),e.jsxs("table",{className:"min-w-full text-sm bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg",children:[e.jsx("thead",{className:"bg-gray-100 dark:bg-gray-700",children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-left",children:"Aspect"}),e.jsx("th",{className:"p-3 text-left",children:"LAZY"}),e.jsx("th",{className:"p-3 text-left",children:"EAGER"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-600",children:[e.jsxs("tr",{children:[e.jsx("td",{className:"p-3",children:"SQL queries"}),e.jsx("td",{children:"May be fewer if association not used"}),e.jsx("td",{children:"Always fetched (join or separate select)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3",children:"Memory footprint"}),e.jsx("td",{children:"Lower if association not used"}),e.jsx("td",{children:"Higher – loads all data"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3",children:"Risk of exception"}),e.jsx("td",{children:"LazyInitializationException outside session"}),e.jsx("td",{children:"None – data already loaded"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3",children:"Default for"}),e.jsx("td",{children:"@OneToMany, @ManyToMany"}),e.jsx("td",{children:"@ManyToOne, @OneToOne"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-3",children:"N+1 problem"}),e.jsx("td",{children:"Can cause if accessed in loop"}),e.jsx("td",{children:"Can cause if misconfigured (e.g., EAGER on both sides)"})]})]})]})]}),e.jsxs("div",{ref:g,className:n("mb-12 bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border-l-8 border-amber-500",t.checklist?"animate-fadeSlideUp":"opacity-0 translate-y-8"),style:{animationDelay:"0.7s"},children:[e.jsx("h3",{className:"text-xl font-bold mb-3 flex items-center gap-2",children:"💡 Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Always prefer LAZY for collections"})," – change to EAGER only after careful analysis."]}),e.jsxs("li",{children:["🔹 Use ",e.jsx("code",{children:"JOIN FETCH"})," to initialize specific associations for a query without changing global fetch type."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Batch fetching"})," (",e.jsx("code",{children:"@BatchSize"}),") is a great middle ground for lazy collections you often need."]}),e.jsxs("li",{children:["🔹 In web apps, consider using ",e.jsx("strong",{children:"DTO projections"})," for view-specific data to avoid LazyInitializationException entirely."]}),e.jsxs("li",{children:["🔹 Enable ",e.jsx("code",{children:"hibernate.show_sql"})," to detect N+1 queries caused by lazy loading inside loops."]})]}),e.jsx("h3",{className:"text-xl font-bold mt-6 mb-3 flex items-center gap-2",children:"⚠️ Common Pitfalls (Beginners)"}),e.jsxs("ul",{className:"space-y-2 text-gray-700 dark:text-gray-300",children:[e.jsxs("li",{children:["❌ ",e.jsx("strong",{children:"LazyInitializationException"})," – trying to access lazy data after session closed."]}),e.jsxs("li",{children:["❌ The ",e.jsx("strong",{children:"N+1 problem"})," – fetching N parent entities, then each triggers a query for children."]}),e.jsxs("li",{children:["❌ Setting ",e.jsx("code",{children:"@OneToMany(fetch = EAGER)"})," and also ",e.jsx("code",{children:"@ManyToOne(fetch = EAGER)"})," on the other side → cartesian product."]}),e.jsxs("li",{children:["❌ Assuming ",e.jsx("code",{children:"@Transactional"})," automatically keeps session open – it does, but only within the method. Once method returns, session closes."]}),e.jsx("li",{children:"❌ Overriding equals/hashCode on entities with lazy fields – can trigger unwanted initialization."})]}),e.jsx("div",{className:"mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg text-center",children:e.jsx("p",{className:"text-yellow-600 dark:text-yellow-400 font-semibold",children:"✅ Mini Checklist: Default to LAZY for collections. Use JOIN FETCH when you know you'll need the association. Keep session open for the duration of data access. Batch fetch for frequently accessed collections. Consider DTOs for complex views."})})]}),e.jsxs("div",{className:"my-12 p-5 bg-gray-100 dark:bg-gray-800/60 rounded-xl border border-gray-300 dark:border-gray-600 text-center transition-all hover:scale-[1.01]",children:[e.jsx("h4",{className:"font-mono text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2",children:"🔎 Think about ..."}),e.jsxs("p",{className:"text-gray-700 dark:text-gray-300",children:["In a school system, you have a REST API endpoint ",e.jsx("code",{children:"/students/{id}"})," that returns student details and their list of courses. If you use lazy loading, the courses won't be included in the response because the session closes before JSON serialization. How would you solve this? (Hint: JOIN FETCH or DTO)."]})]}),e.jsx(E,{title:"Lazy Loading vs Eager Loading - Expert FAQs",questions:ie}),e.jsx("div",{className:"mt-12",children:e.jsx(S,{note:"⏳ Lazy loading is one of Hibernate's most misunderstood features. I tell students: 'Think of it as on-demand loading.' I've fixed countless production issues caused by N+1 queries from lazy loading in loops. Always show the SQL log – with lazy you see separate queries, with JOIN FETCH you see one. And the LazyInitializationException? That's a rite of passage! Once they understand proxies, they become real Hibernate pros."})})]})]})},ye=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{he as T,ue as a,me as b,pe as c,ye as d};
