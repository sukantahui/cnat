import{j as e,a9 as r}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const n=`// Model/Entity class representing a student\r
public class Student {\r
    private int id;\r
    private String name;\r
    private int age;\r
    private String city;\r
\r
    public Student() {}\r
\r
    public Student(int id, String name, int age, String city) {\r
        this.id = id;\r
        this.name = name;\r
        this.age = age;\r
        this.city = city;\r
    }\r
\r
    // Getters and setters\r
    public int getId() { return id; }\r
    public void setId(int id) { this.id = id; }\r
\r
    public String getName() { return name; }\r
    public void setName(String name) { this.name = name; }\r
\r
    public int getAge() { return age; }\r
    public void setAge(int age) { this.age = age; }\r
\r
    public String getCity() { return city; }\r
    public void setCity(String city) { this.city = city; }\r
\r
    @Override\r
    public String toString() {\r
        return "Student{" +\r
                "id=" + id +\r
                ", name='" + name + '\\'' +\r
                ", age=" + age +\r
                ", city='" + city + '\\'' +\r
                '}';\r
    }\r
}`,i=`import java.util.List;\r
\r
// DAO interface – defines all database operations for Student\r
public interface StudentDAO {\r
    void save(Student student);\r
    void update(Student student);\r
    void delete(int id);\r
    Student getById(int id);\r
    List<Student> getAll();\r
}`,l=`import javax.sql.DataSource;\r
import java.sql.*;\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
// JDBC implementation of StudentDAO\r
public class StudentDAOImpl implements StudentDAO {\r
    private DataSource dataSource;\r
\r
    // DataSource is injected via constructor (connection pooling)\r
    public StudentDAOImpl(DataSource dataSource) {\r
        this.dataSource = dataSource;\r
    }\r
\r
    @Override\r
    public void save(Student student) {\r
        String sql = "INSERT INTO students (name, age, city) VALUES (?, ?, ?)";\r
        try (Connection conn = dataSource.getConnection();\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setString(1, student.getName());\r
            pstmt.setInt(2, student.getAge());\r
            pstmt.setString(3, student.getCity());\r
            pstmt.executeUpdate();\r
        } catch (SQLException e) {\r
            throw new RuntimeException("Error saving student", e);\r
        }\r
    }\r
\r
    @Override\r
    public void update(Student student) {\r
        String sql = "UPDATE students SET name = ?, age = ?, city = ? WHERE id = ?";\r
        try (Connection conn = dataSource.getConnection();\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setString(1, student.getName());\r
            pstmt.setInt(2, student.getAge());\r
            pstmt.setString(3, student.getCity());\r
            pstmt.setInt(4, student.getId());\r
            pstmt.executeUpdate();\r
        } catch (SQLException e) {\r
            throw new RuntimeException("Error updating student", e);\r
        }\r
    }\r
\r
    @Override\r
    public void delete(int id) {\r
        String sql = "DELETE FROM students WHERE id = ?";\r
        try (Connection conn = dataSource.getConnection();\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setInt(1, id);\r
            pstmt.executeUpdate();\r
        } catch (SQLException e) {\r
            throw new RuntimeException("Error deleting student", e);\r
        }\r
    }\r
\r
    @Override\r
    public Student getById(int id) {\r
        String sql = "SELECT id, name, age, city FROM students WHERE id = ?";\r
        try (Connection conn = dataSource.getConnection();\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setInt(1, id);\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                if (rs.next()) {\r
                    return new Student(\r
                            rs.getInt("id"),\r
                            rs.getString("name"),\r
                            rs.getInt("age"),\r
                            rs.getString("city")\r
                    );\r
                }\r
            }\r
        } catch (SQLException e) {\r
            throw new RuntimeException("Error fetching student by id", e);\r
        }\r
        return null;\r
    }\r
\r
    @Override\r
    public List<Student> getAll() {\r
        List<Student> students = new ArrayList<>();\r
        String sql = "SELECT id, name, age, city FROM students";\r
        try (Connection conn = dataSource.getConnection();\r
             Statement stmt = conn.createStatement();\r
             ResultSet rs = stmt.executeQuery(sql)) {\r
            while (rs.next()) {\r
                students.add(new Student(\r
                        rs.getInt("id"),\r
                        rs.getString("name"),\r
                        rs.getInt("age"),\r
                        rs.getString("city")\r
                ));\r
            }\r
        } catch (SQLException e) {\r
            throw new RuntimeException("Error fetching all students", e);\r
        }\r
        return students;\r
    }\r
}`,o=`import com.zaxxer.hikari.HikariConfig;\r
import com.zaxxer.hikari.HikariDataSource;\r
\r
import javax.sql.DataSource;\r
import java.util.List;\r
\r
public class DAODemo {\r
    public static void main(String[] args) {\r
        // Setup DataSource (HikariCP)\r
        HikariConfig config = new HikariConfig();\r
        config.setJdbcUrl("jdbc:mysql://localhost:3306/schoolDB");\r
        config.setUsername("root");\r
        config.setPassword("password");\r
        config.setMaximumPoolSize(5);\r
\r
        DataSource dataSource = new HikariDataSource(config);\r
\r
        // Create DAO instance\r
        StudentDAO studentDAO = new StudentDAOImpl(dataSource);\r
\r
        // Create a new student\r
        Student newStudent = new Student(0, "Swadeep", 20, "Barrackpore");\r
        studentDAO.save(newStudent);\r
        System.out.println("Student saved.");\r
\r
        // Retrieve all students\r
        List<Student> students = studentDAO.getAll();\r
        System.out.println("All students:");\r
        for (Student s : students) {\r
            System.out.println(s);\r
        }\r
\r
        // Update a student (assume id 1 exists)\r
        Student student = studentDAO.getById(1);\r
        if (student != null) {\r
            student.setCity("Kolkata");\r
            studentDAO.update(student);\r
            System.out.println("Student updated.");\r
        }\r
\r
        // Delete a student (id 2)\r
        studentDAO.delete(2);\r
        System.out.println("Student deleted (if existed).");\r
    }\r
}`,d=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to DAO Design Pattern",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🏗️ DAO (Data Access Object) Design Pattern"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["The ",e.jsx("strong",{children:"Data Access Object (DAO)"})," pattern is a structural pattern that separates the data persistence logic from the business logic. It provides an abstract interface to the database, hiding all the low‑level JDBC details. This makes the code cleaner, more testable, and easier to maintain."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Abhronila"})," from Ichapur is building a student management system. Without DAO, her business logic would be mixed with SQL statements, making changes difficult. By using DAO, she can switch from MySQL to PostgreSQL later without rewriting the whole application."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"DAO pattern diagram",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧩 DAO Pattern Structure"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"120",height:"60",rx:"8",className:"stroke-indigo-500 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"40",y:"55",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Business Layer"}),e.jsx("text",{x:"30",y:"75",className:"text-[8px] fill-gray-500",stroke:"none",children:"(Service/Controller)"}),e.jsx("rect",{x:"200",y:"20",width:"120",height:"60",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"220",y:"55",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"«interface»"}),e.jsx("text",{x:"240",y:"75",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"StudentDAO"}),e.jsx("rect",{x:"380",y:"20",width:"120",height:"60",rx:"8",className:"stroke-sky-500 fill-sky-50 dark:fill-sky-900/20"}),e.jsx("text",{x:"400",y:"55",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"StudentDAOImpl"}),e.jsx("text",{x:"410",y:"75",className:"text-[8px] fill-gray-500",stroke:"none",children:"(JDBC code)"}),e.jsx("rect",{x:"500",y:"120",width:"80",height:"40",rx:"8",className:"stroke-purple-500 fill-purple-50 dark:fill-purple-900/20"}),e.jsx("text",{x:"510",y:"150",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Database"}),e.jsx("path",{d:"M140 50 L200 50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M320 50 L380 50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M440 80 L540 120",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"450",y:"100",className:"text-[8px] fill-gray-500",stroke:"none",children:"SQL"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"Business layer depends on the DAO interface, not the implementation. The implementation handles all JDBC code."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Components of DAO pattern",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📦 Key Components"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-600 dark:text-indigo-400",children:"1. Model / Entity"}),e.jsxs("p",{className:"mt-2 text-sm",children:["Simple Java class representing a database table (e.g., ",e.jsx("code",{children:"Student"})," with fields, getters, setters)."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-600 dark:text-emerald-400",children:"2. DAO Interface"}),e.jsxs("p",{className:"mt-2 text-sm",children:["Defines CRUD operations (e.g., ",e.jsx("code",{children:"getAll()"}),", ",e.jsx("code",{children:"save(student)"}),", ",e.jsx("code",{children:"update(student)"}),",",e.jsx("code",{children:"delete(id)"}),")."]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsx("h3",{className:"text-xl font-bold text-sky-600 dark:text-sky-400",children:"3. DAO Implementation"}),e.jsx("p",{className:"mt-2 text-sm",children:"Implements the interface using JDBC (or JPA, etc.). Contains all database access logic."})]})]}),e.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"Optionally, a DAO factory can be used to instantiate the correct implementation."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Benefits of DAO",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"✅ Why Use DAO?"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200 bg-green-50 dark:bg-green-900/20 p-4 rounded-lg",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Separation of Concerns:"})," Business logic doesn't deal with SQL or JDBC."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Testability:"})," You can mock the DAO interface to unit test business logic without a database."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Maintainability:"})," Changes to the database (e.g., switching from MySQL to Oracle) only affect the DAO implementation."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Reusability:"})," DAO can be used by multiple parts of the application."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Readability:"})," Code becomes cleaner and more focused."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for DAO pattern",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Student Model (Entity)"}),e.jsx(t,{fileModule:n,title:"Student.java",highlightLines:[3,4,5,6,7,8,9,10,11,12,13]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 StudentDAO Interface"}),e.jsx(t,{fileModule:i,title:"StudentDAO.java",highlightLines:[4,5,6,7,8]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 StudentDAOImpl (JDBC Implementation)"}),e.jsx(t,{fileModule:l,title:"StudentDAOImpl.java",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using the DAO (Demo)"}),e.jsx(t,{fileModule:o,title:"DAODemo.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," In ",e.jsx("code",{children:"StudentDAOImpl"}),", we use a connection pool (DataSource) instead of DriverManager. This is a production‑grade approach. How would you modify the code to use a different database?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Putting JDBC code directly in the business layer (defeats the purpose of DAO)."}),e.jsx("li",{children:"Not using interfaces – makes it harder to switch implementations or mock for testing."}),e.jsx("li",{children:"Forgetting to close resources (connections, statements, result sets) in the DAO implementation."}),e.jsxs("li",{children:["Handling ",e.jsx("code",{children:"SQLException"})," improperly – either swallowing or exposing it to business layer."]}),e.jsx("li",{children:"Creating a new connection for every DAO call without pooling – kills performance."}),e.jsxs("li",{children:["Making DAO methods ",e.jsx("code",{children:"static"})," – hinders dependency injection and testability."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always define a DAO interface, even if you have only one implementation."}),e.jsx("li",{children:"Use connection pooling (DataSource) in DAO implementations."}),e.jsxs("li",{children:["Wrap low‑level SQL exceptions in a custom runtime exception (e.g., ",e.jsx("code",{children:"DataAccessException"}),")."]}),e.jsx("li",{children:"Use try‑with‑resources to auto‑close JDBC resources."}),e.jsx("li",{children:"Keep transaction management outside the DAO (in the service layer)."}),e.jsx("li",{children:"Inject DataSource via constructor to make DAOs testable and configurable."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Generic DAO:"})," Create a base interface ",e.jsx("code",{children:"GenericDAO<T, ID>"})," with common methods to reduce boilerplate."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"DTO vs Entity:"})," DAO typically returns entity objects. For complex queries, you might return DTOs (Data Transfer Objects)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Spring JdbcTemplate:"})," In Spring, you can use ",e.jsx("code",{children:"JdbcTemplate"})," to simplify JDBC code inside DAO implementations."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Testing:"})," Use an in‑memory database (like H2) for testing DAO implementations."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debangshu's trick:"})," Keep a separate ",e.jsx("code",{children:"ConnectionFactory"})," class that provides DataSource – then all DAOs can use it consistently."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," The DAO pattern is fundamental in enterprise Java. Students often skip the interface – emphasize that interfaces enable loose coupling and easier testing.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Swadeep, think of DAO as a restaurant menu: the interface lists what you can order, but the kitchen (implementation) can change without affecting the menu."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand the purpose of the DAO pattern."}),e.jsx("li",{children:"✔️ I can create a model class, DAO interface, and DAO implementation."}),e.jsx("li",{children:"✔️ I know how to use DataSource inside a DAO."}),e.jsx("li",{children:"✔️ I understand the benefits of separating data access from business logic."}),e.jsx("li",{children:"✔️ I can write unit tests using a mock DAO."}),e.jsx("li",{children:"✔️ I am aware of common pitfalls and best practices for DAOs."})]})})]})]})]})},T=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),c=`import java.sql.*;\r
import java.io.FileInputStream;\r
import java.io.IOException;\r
\r
public class BlobInsert {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/libraryDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "INSERT INTO books (title, cover_image, description) VALUES (?, ?, ?)";\r
        String imagePath = "book_cover.jpg"; // assume this file exists\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql);\r
             FileInputStream fis = new FileInputStream(imagePath)) {\r
\r
            pstmt.setString(1, "Java Programming");\r
            // Set BLOB parameter using input stream (streaming)\r
            pstmt.setBinaryStream(2, fis, fis.available()); // .available() gives file size (for small files)\r
            // For very large files, better to pass length separately or use setBinaryStream with no length\r
            pstmt.setString(3, "A comprehensive guide to Java.");\r
\r
            int rows = pstmt.executeUpdate();\r
            System.out.println(rows + " row(s) inserted with BLOB.");\r
\r
        } catch (SQLException | IOException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,m=`import java.sql.*;\r
import java.io.FileOutputStream;\r
import java.io.IOException;\r
import java.io.InputStream;\r
\r
public class BlobRetrieve {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/libraryDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "SELECT cover_image FROM books WHERE id = ?";\r
        int bookId = 1; // assume this ID exists\r
        String outputFile = "retrieved_cover.jpg";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
            pstmt.setInt(1, bookId);\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                if (rs.next()) {\r
                    // Get the BLOB as an input stream\r
                    try (InputStream is = rs.getBinaryStream("cover_image");\r
                         FileOutputStream fos = new FileOutputStream(outputFile)) {\r
\r
                        byte[] buffer = new byte[1024];\r
                        int bytesRead;\r
                        while ((bytesRead = is.read(buffer)) != -1) {\r
                            fos.write(buffer, 0, bytesRead);\r
                        }\r
                        System.out.println("Image saved to " + outputFile);\r
                    }\r
                }\r
            }\r
        } catch (SQLException | IOException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,h=`import java.sql.*;\r
import java.io.FileReader;\r
import java.io.IOException;\r
\r
public class ClobInsert {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/libraryDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "INSERT INTO books (title, description) VALUES (?, ?)";\r
        String descriptionPath = "book_description.txt"; // assume this file exists\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql);\r
             FileReader fr = new FileReader(descriptionPath)) {\r
\r
            pstmt.setString(1, "Effective Java");\r
            // Set CLOB parameter using character stream\r
            pstmt.setCharacterStream(2, fr);\r
\r
            int rows = pstmt.executeUpdate();\r
            System.out.println(rows + " row(s) inserted with CLOB.");\r
\r
        } catch (SQLException | IOException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,x=`import java.sql.*;\r
import java.io.Reader;\r
import java.io.FileWriter;\r
import java.io.IOException;\r
\r
public class ClobRetrieve {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/libraryDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "SELECT description FROM books WHERE id = ?";\r
        int bookId = 1; // assume this ID exists\r
        String outputFile = "retrieved_description.txt";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
            pstmt.setInt(1, bookId);\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                if (rs.next()) {\r
                    // Get the CLOB as a character stream\r
                    try (Reader reader = rs.getCharacterStream("description");\r
                         FileWriter writer = new FileWriter(outputFile)) {\r
\r
                        char[] buffer = new char[1024];\r
                        int charsRead;\r
                        while ((charsRead = reader.read(buffer)) != -1) {\r
                            writer.write(buffer, 0, charsRead);\r
                        }\r
                        System.out.println("Description saved to " + outputFile);\r
                    }\r
                }\r
            }\r
        } catch (SQLException | IOException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,u=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to BLOB and CLOB",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🖼️ Handling BLOB and CLOB Data"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["Databases can store more than just numbers and short strings. ",e.jsx("strong",{children:"BLOB"})," (Binary Large Object) is used for binary data like images, PDFs, or audio files. ",e.jsx("strong",{children:"CLOB"})," (Character Large Object) stores large character data, such as entire books or XML documents. JDBC provides methods to read and write these large objects efficiently."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Tuhina"})," from Shyamnagar is building a digital library system. She needs to store book covers (images) and full‑text book descriptions (CLOB) in the database. JDBC's BLOB/CLOB support makes this possible."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"BLOB vs CLOB comparison",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📊 BLOB vs CLOB"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-2",children:[e.jsx("svg",{className:"w-10 h-10 text-blue-600 dark:text-blue-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})}),e.jsx("h3",{className:"text-xl font-bold",children:"BLOB"})]}),e.jsx("p",{children:"Binary Large Object – stores binary data (images, videos, files)."}),e.jsxs("ul",{className:"list-disc list-inside text-sm mt-2",children:[e.jsxs("li",{children:["JDBC type: ",e.jsx("code",{children:"Types.BLOB"})]}),e.jsxs("li",{children:["Java mapping: ",e.jsx("code",{children:"byte[]"}),", ",e.jsx("code",{children:"InputStream"})]}),e.jsxs("li",{children:["Methods: ",e.jsx("code",{children:"setBinaryStream()"}),", ",e.jsx("code",{children:"getBinaryStream()"}),", ",e.jsx("code",{children:"setBytes()"}),", ",e.jsx("code",{children:"getBytes()"})]})]})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-2",children:[e.jsx("svg",{className:"w-10 h-10 text-green-600 dark:text-green-400",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"})}),e.jsx("h3",{className:"text-xl font-bold",children:"CLOB"})]}),e.jsx("p",{children:"Character Large Object – stores large text data (books, XML, JSON)."}),e.jsxs("ul",{className:"list-disc list-inside text-sm mt-2",children:[e.jsxs("li",{children:["JDBC type: ",e.jsx("code",{children:"Types.CLOB"})]}),e.jsxs("li",{children:["Java mapping: ",e.jsx("code",{children:"String"}),", ",e.jsx("code",{children:"Reader"})]}),e.jsxs("li",{children:["Methods: ",e.jsx("code",{children:"setCharacterStream()"}),", ",e.jsx("code",{children:"getCharacterStream()"}),", ",e.jsx("code",{children:"setString()"}),", ",e.jsx("code",{children:"getString()"})]})]})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Table structure",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🗂️ Example Table Schema"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("pre",{className:"text-sm bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-x-auto",children:`CREATE TABLE books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    cover_image BLOB,                -- stores the book cover image
    description CLOB                  -- stores the full book description
);`}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 mt-2",children:["MySQL, PostgreSQL, Oracle all support BLOB and CLOB types, though type names may vary (e.g., ",e.jsx("code",{children:"TEXT"})," for large text in MySQL)."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"BLOB storage flow",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📥 Storing a BLOB (Image)"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 150",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"30",width:"80",height:"60",rx:"4",className:"stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"40",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"image.jpg"}),e.jsx("rect",{x:"120",y:"20",width:"100",height:"40",rx:"4",className:"stroke-emerald-400 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"140",y:"45",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"FileInputStream"}),e.jsx("rect",{x:"240",y:"20",width:"120",height:"40",rx:"4",className:"stroke-sky-400 fill-sky-50 dark:fill-sky-900/20"}),e.jsx("text",{x:"260",y:"45",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"PreparedStatement"}),e.jsx("text",{x:"250",y:"60",className:"text-[8px] fill-gray-500",stroke:"none",children:"setBinaryStream()"}),e.jsx("rect",{x:"380",y:"30",width:"80",height:"60",rx:"4",className:"stroke-purple-400 fill-purple-50 dark:fill-purple-900/20"}),e.jsx("text",{x:"400",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Database"}),e.jsx("path",{d:"M100 60 L120 40",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M220 40 L240 40",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M360 40 L380 60",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["The image file is read as a stream and sent to the database via ",e.jsx("code",{children:"setBinaryStream()"}),"."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for BLOB and CLOB",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Inserting a BLOB (Image)"}),e.jsx(t,{fileModule:c,title:"BlobInsert.java",highlightLines:[7,8,9,10,11,12,13,14,15,16]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Retrieving a BLOB"}),e.jsx(t,{fileModule:m,title:"BlobRetrieve.java",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17,18,19]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Inserting a CLOB (Large Text)"}),e.jsx(t,{fileModule:h,title:"ClobInsert.java",highlightLines:[6,7,8,9,10,11,12,13]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Retrieving a CLOB"}),e.jsx(t,{fileModule:x,title:"ClobRetrieve.java",highlightLines:[6,7,8,9,10,11,12,13,14,15,16]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," For very large files (GBs), reading the entire file into a byte array (",e.jsx("code",{children:"setBytes()"}),") may cause memory issues. Always use streaming methods (",e.jsx("code",{children:"setBinaryStream()"}),",",e.jsx("code",{children:"setCharacterStream()"}),") for large objects."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Using ",e.jsx("code",{children:"setBytes()"})," or ",e.jsx("code",{children:"getBytes()"})," for very large files – leads to memory overflow."]}),e.jsx("li",{children:"Forgetting to close streams (FileInputStream, etc.) – resource leaks."}),e.jsx("li",{children:"Not setting the content length correctly – some databases need to know the length."}),e.jsx("li",{children:"Assuming all databases support the same BLOB/CLOB method names (e.g., Oracle uses different approach)."}),e.jsx("li",{children:"Storing large objects in the database without considering performance – sometimes file system is better."}),e.jsxs("li",{children:["Not handling ",e.jsx("code",{children:"SQLException"})," properly when streams are interrupted."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsxs("li",{children:["Always use streaming methods (",e.jsx("code",{children:"setBinaryStream"}),", ",e.jsx("code",{children:"getBinaryStream"}),") for large objects."]}),e.jsx("li",{children:"Close input/output streams in finally blocks or use try-with-resources."}),e.jsx("li",{children:"Consider storing only the file path in the database and files on disk if the files are very large (videos)."}),e.jsx("li",{children:"Set appropriate fetch size for CLOBs to avoid memory issues."}),e.jsxs("li",{children:["Use database-specific optimizations (e.g., Oracle's ",e.jsx("code",{children:"BLOB"})," and ",e.jsx("code",{children:"CLOB"})," locators)."]}),e.jsx("li",{children:"Test with realistic file sizes to ensure performance."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"BLOB length:"})," Use ",e.jsx("code",{children:"preparedStatement.setBinaryStream(paramIndex, inputStream, file.length())"}),"to give the database a hint about the size (improves performance)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"CLOB from file:"})," For a text file, use ",e.jsx("code",{children:"new FileReader(file)"})," with ",e.jsx("code",{children:"setCharacterStream"}),"."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Partial reading:"})," You can read BLOB/CLOB in chunks using streams to process large data without loading it all."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Database limits:"})," Know your database's maximum BLOB/CLOB size (MySQL's LONGBLOB can store up to 4GB)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Swadeep's trick:"})," For thumbnails, store the image as BLOB, but also store a thumbnail version to speed up listing pages."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Many students think storing images in the database is always bad – it's actually a valid approach for small to medium files and when transactional integrity is required. Teach them to choose based on use case.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Debangshu, if you need to keep the image and metadata in sync (e.g., medical records), database BLOB is great. For serving millions of images, a CDN + file system is better."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand the difference between BLOB and CLOB."}),e.jsx("li",{children:"✔️ I can insert an image (BLOB) into the database using streaming."}),e.jsx("li",{children:"✔️ I can retrieve and save a BLOB to a file."}),e.jsx("li",{children:"✔️ I can store and retrieve large text (CLOB) using character streams."}),e.jsx("li",{children:"✔️ I know to always use streaming for large objects."}),e.jsx("li",{children:"✔️ I am aware of the trade‑offs of storing files in the database vs. file system."})]})})]})]})]})},B=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`import java.sql.*;\r
\r
public class CallableStatementIn {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Assume a stored procedure: get_students_by_city(IN city_name VARCHAR)\r
        String sql = "{call get_students_by_city(?)}";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CallableStatement cstmt = conn.prepareCall(sql)) {\r
\r
            cstmt.setString(1, "Barrackpore");\r
            boolean hadResults = cstmt.execute();\r
\r
            if (hadResults) {\r
                try (ResultSet rs = cstmt.getResultSet()) {\r
                    while (rs.next()) {\r
                        System.out.println(rs.getString("name"));\r
                    }\r
                }\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,g=`import java.sql.*;\r
\r
public class CallableStatementOut {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Stored procedure: get_student_count_by_city(IN city_name VARCHAR, OUT count INT)\r
        String sql = "{call get_student_count_by_city(?, ?)}";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CallableStatement cstmt = conn.prepareCall(sql)) {\r
\r
            cstmt.setString(1, "Shyamnagar");\r
            cstmt.registerOutParameter(2, Types.INTEGER);\r
\r
            cstmt.execute();\r
\r
            int count = cstmt.getInt(2);\r
            System.out.println("Number of students in Shyamnagar: " + count);\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,b=`import java.sql.*;\r
\r
public class CallableStatementInOut {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Stored procedure: increment_counter(INOUT counter INT)\r
        String sql = "{call increment_counter(?)}";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CallableStatement cstmt = conn.prepareCall(sql)) {\r
\r
            cstmt.setInt(1, 5);\r
            cstmt.registerOutParameter(1, Types.INTEGER);\r
\r
            cstmt.execute();\r
\r
            int newValue = cstmt.getInt(1);\r
            System.out.println("New counter value: " + newValue);\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,j=`import java.sql.*;\r
\r
public class CallableStatementResultSet {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Stored procedure: get_all_students() returns a result set\r
        String sql = "{call get_all_students()}";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CallableStatement cstmt = conn.prepareCall(sql);\r
             ResultSet rs = cstmt.executeQuery()) {\r
\r
            while (rs.next()) {\r
                System.out.printf("ID: %d, Name: %s, Age: %d, City: %s%n",\r
                        rs.getInt("id"),\r
                        rs.getString("name"),\r
                        rs.getInt("age"),\r
                        rs.getString("city"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,y=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Stored Procedures and CallableStatement",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"📞 Calling Stored Procedures with CallableStatement"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["A ",e.jsx("strong",{children:"stored procedure"})," is a set of pre‑compiled SQL statements stored in the database. It can accept parameters, perform complex operations, and return results. In JDBC, we use",e.jsx("code",{className:"mx-1",children:"CallableStatement"})," to invoke stored procedures. This is especially useful for encapsulating business logic in the database, improving performance by reducing network traffic."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Abhronila"})," from Ichapur is building a reporting system. The company's DBA created a stored procedure to calculate monthly sales. Abhronila needs to call it from Java – that's where",e.jsx("code",{children:"CallableStatement"})," comes in."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"What is a stored procedure?",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🏛️ Stored Procedures"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("p",{className:"mb-3",children:"A stored procedure is like a method in Java – it has a name, can take parameters, and can return values. It's stored in the database and can be called by any application."}),e.jsx("p",{className:"font-semibold",children:"Example (MySQL):"}),e.jsx("pre",{className:"bg-gray-100 dark:bg-gray-900 p-3 rounded text-sm overflow-x-auto",children:`DELIMITER //
CREATE PROCEDURE GetStudentCountByCity(IN city_name VARCHAR(50), OUT count INT)
BEGIN
    SELECT COUNT(*) INTO count FROM students WHERE city = city_name;
END //
DELIMITER ;`}),e.jsx("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:"This procedure takes an input city name and returns the number of students in that city via an OUT parameter."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"CallableStatement basics",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🛠️ CallableStatement"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsxs("p",{className:"mb-3",children:[e.jsx("code",{children:"CallableStatement"})," extends ",e.jsx("code",{children:"PreparedStatement"})," and is used to execute stored procedures. The SQL syntax varies by database, but the standard JDBC escape syntax is:"]}),e.jsx("pre",{className:"bg-gray-100 dark:bg-gray-900 p-2 rounded text-sm",children:`{call procedure_name(?, ?, ...)}  -- for procedures
{? = call function_name(?, ...)}      -- for functions`}),e.jsx("h3",{className:"font-semibold mt-4",children:"Key methods:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("code",{children:"registerOutParameter(int index, int sqlType)"})," – declares an OUT parameter type."]}),e.jsxs("li",{children:[e.jsx("code",{children:"setXxx(int index, value)"})," – sets IN parameters (same as PreparedStatement)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"execute()"})," – executes the procedure."]}),e.jsxs("li",{children:[e.jsx("code",{children:"getXxx(int index)"})," – retrieves OUT parameter values after execution."]})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Parameter types diagram",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔄 IN, OUT, and INOUT Parameters"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 150",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"30",width:"100",height:"60",rx:"8",className:"stroke-indigo-500 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"40",y:"65",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Java"}),e.jsx("rect",{x:"150",y:"20",width:"120",height:"40",rx:"4",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"170",y:"45",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"CallableStatement"}),e.jsx("rect",{x:"300",y:"30",width:"100",height:"60",rx:"8",className:"stroke-purple-500 fill-purple-50 dark:fill-purple-900/20"}),e.jsx("text",{x:"330",y:"65",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Database"}),e.jsx("path",{d:"M120 50 L150 40",className:"stroke-green-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"130",y:"30",className:"text-[8px] fill-green-600",stroke:"none",children:"IN (setXxx)"}),e.jsx("path",{d:"M270 40 L300 50",className:"stroke-blue-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("text",{x:"210",y:"70",className:"text-[8px] fill-blue-600",stroke:"none",children:"OUT (getXxx)"}),e.jsx("text",{x:"310",y:"20",className:"text-[8px] fill-gray-500",stroke:"none",children:"CALL proc(IN, OUT)"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"IN parameters are set before execution; OUT parameters are retrieved after."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for CallableStatement",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Stored Procedure with IN Parameter"}),e.jsx(t,{fileModule:p,title:"CallableStatementIn.java",highlightLines:[6,7,8,9,10,11]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Stored Procedure with OUT Parameter"}),e.jsx(t,{fileModule:g,title:"CallableStatementOut.java",highlightLines:[7,8,9,10,11,12,13,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Stored Procedure with INOUT Parameter"}),e.jsx(t,{fileModule:b,title:"CallableStatementInOut.java",highlightLines:[7,8,9,10,11,12,13]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Stored Procedure Returning a ResultSet"}),e.jsx(t,{fileModule:j,title:"CallableStatementResultSet.java",highlightLines:[6,7,8,9,10,11,12,13,14]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," The OUT parameter must be registered with the correct SQL type (",e.jsx("code",{children:"Types.INTEGER"}),", ",e.jsx("code",{children:"Types.VARCHAR"}),", etc.) before execution. What happens if you use the wrong type?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Forgetting to register OUT parameters before execution."}),e.jsxs("li",{children:["Using the wrong SQL type when registering OUT parameters (e.g., using ",e.jsx("code",{children:"Types.INTEGER"})," for a VARCHAR)."]}),e.jsxs("li",{children:["Not handling ",e.jsx("code",{children:"SQLException"})," when the procedure doesn't exist or has wrong parameters."]}),e.jsx("li",{children:"Assuming all databases use the same escape syntax – some databases have proprietary syntax."}),e.jsxs("li",{children:["Calling ",e.jsx("code",{children:"executeQuery()"})," for a procedure that returns multiple result sets or update counts."]}),e.jsx("li",{children:"Not closing the CallableStatement (though it's auto‑closed in try‑with‑resources)."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Use stored procedures for complex database operations that are used frequently."}),e.jsxs("li",{children:["Always register OUT parameters with the correct JDBC type (",e.jsx("code",{children:"java.sql.Types"}),")."]}),e.jsxs("li",{children:["Use the standard escape syntax ",e.jsx("code",{children:"call proc(?,?)"})," for portability."]}),e.jsxs("li",{children:["For procedures that return result sets, use ",e.jsx("code",{children:"execute()"})," and then ",e.jsx("code",{children:"getResultSet()"}),"."]}),e.jsxs("li",{children:["Handle multiple result sets with ",e.jsx("code",{children:"getMoreResults()"})," if needed."]}),e.jsx("li",{children:"Document the stored procedure's parameters and return type clearly in your code."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debugging:"})," Log the actual SQL string (including parameter values) before execution."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Named parameters:"})," Some databases (like Oracle) support named parameters using ",e.jsx("code",{children:"/*+*/"})," hints – but not portable."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Multiple OUT parameters:"})," Register them in the order they appear in the procedure definition."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Returning cursors:"})," In Oracle, you can return a REF CURSOR and retrieve it as a ResultSet."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Swadeep's trick:"})," Create a wrapper method for each stored procedure in a DAO class – keeps JDBC code centralized and reusable."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Stored procedures are powerful but can tie your application to a specific database. Use them judiciously – for complex logic that benefits from being close to the data, but avoid business logic in the database if you need database independence.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Tuhina, think of stored procedures as APIs provided by the database. CallableStatement is your HTTP client to call those APIs."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand what stored procedures are and when to use them."}),e.jsx("li",{children:"✔️ I know how to create a CallableStatement using the escape syntax."}),e.jsx("li",{children:"✔️ I can set IN parameters, register OUT parameters, and retrieve results."}),e.jsx("li",{children:"✔️ I can handle stored procedures that return result sets."}),e.jsx("li",{children:"✔️ I know the difference between IN, OUT, and INOUT parameters."}),e.jsx("li",{children:"✔️ I am aware of common pitfalls and best practices."})]})})]})]})]})},E=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`import javax.sql.rowset.JdbcRowSet;\r
import javax.sql.rowset.RowSetProvider;\r
import java.sql.SQLException;\r
\r
public class JdbcRowSetExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (JdbcRowSet jrs = RowSetProvider.newFactory().createJdbcRowSet()) {\r
            jrs.setUrl(url);\r
            jrs.setUsername(user);\r
            jrs.setPassword(password);\r
            jrs.setCommand("SELECT id, name, age, city FROM students");\r
            jrs.execute();\r
\r
            // JdbcRowSet is scrollable and updatable\r
            jrs.last();\r
            System.out.println("Total rows: " + jrs.getRow());\r
\r
            jrs.beforeFirst();\r
            while (jrs.next()) {\r
                System.out.printf("%d: %s (%d) from %s%n",\r
                        jrs.getInt("id"),\r
                        jrs.getString("name"),\r
                        jrs.getInt("age"),\r
                        jrs.getString("city"));\r
            }\r
\r
            // Update example (connected)\r
            jrs.absolute(1);\r
            jrs.updateString("city", "Kolkata");\r
            jrs.updateRow(); // updates database immediately\r
            System.out.println("First row updated.");\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,S=`import javax.sql.rowset.CachedRowSet;\r
import javax.sql.rowset.RowSetProvider;\r
import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class CachedRowSetExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CachedRowSet crs = RowSetProvider.newFactory().createCachedRowSet()) {\r
\r
            // Populate the CachedRowSet\r
            crs.setCommand("SELECT id, name, age, city FROM students");\r
            crs.execute(conn); // uses the provided connection\r
\r
            // Now we can close the connection\r
            conn.close();\r
            System.out.println("Connection closed, but CachedRowSet still holds data.");\r
\r
            // Navigate and modify offline\r
            crs.last();\r
            System.out.println("Total rows: " + crs.getRow());\r
\r
            // Modify data (offline)\r
            crs.absolute(2);\r
            crs.updateString("city", "Delhi");\r
            crs.updateRow();\r
\r
            // To sync changes back, we need a new connection\r
            try (Connection newConn = DriverManager.getConnection(url, user, password)) {\r
                crs.acceptChanges(newConn);\r
                System.out.println("Changes synchronized to database.");\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,w=`import javax.sql.rowset.WebRowSet;\r
import javax.sql.rowset.RowSetProvider;\r
import java.io.FileReader;\r
import java.io.FileWriter;\r
import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class WebRowSetExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
        String xmlFile = "students.xml";\r
\r
        // Write to XML\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             WebRowSet wrs = RowSetProvider.newFactory().createWebRowSet()) {\r
\r
            wrs.setCommand("SELECT id, name, age, city FROM students");\r
            wrs.execute(conn);\r
\r
            try (FileWriter writer = new FileWriter(xmlFile)) {\r
                wrs.writeXml(writer);\r
                System.out.println("Data written to " + xmlFile);\r
            }\r
\r
        } catch (Exception e) {\r
            e.printStackTrace();\r
        }\r
\r
        // Read from XML\r
        try (WebRowSet wrs2 = RowSetProvider.newFactory().createWebRowSet();\r
             FileReader reader = new FileReader(xmlFile)) {\r
\r
            wrs2.readXml(reader);\r
            while (wrs2.next()) {\r
                System.out.printf("%d: %s%n", wrs2.getInt("id"), wrs2.getString("name"));\r
            }\r
\r
        } catch (Exception e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,k=`import javax.sql.rowset.JoinRowSet;\r
import javax.sql.rowset.CachedRowSet;\r
import javax.sql.rowset.RowSetProvider;\r
import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class RowSetJoinExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             CachedRowSet studentsRs = RowSetProvider.newFactory().createCachedRowSet();\r
             CachedRowSet coursesRs = RowSetProvider.newFactory().createCachedRowSet();\r
             JoinRowSet joinRs = RowSetProvider.newFactory().createJoinRowSet()) {\r
\r
            // Fetch students\r
            studentsRs.setCommand("SELECT id, name FROM students");\r
            studentsRs.execute(conn);\r
            studentsRs.setMatchColumn("id"); // column to join on\r
\r
            // Fetch courses (assuming a courses table with student_id)\r
            coursesRs.setCommand("SELECT student_id, course_name FROM courses");\r
            coursesRs.execute(conn);\r
            coursesRs.setMatchColumn("student_id");\r
\r
            // Add both to JoinRowSet\r
            joinRs.addRowSet(studentsRs);\r
            joinRs.addRowSet(coursesRs);\r
\r
            // Now joinRs contains the joined data\r
            while (joinRs.next()) {\r
                System.out.printf("Student: %s, Course: %s%n",\r
                        joinRs.getString("name"),\r
                        joinRs.getString("course_name"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,N=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to RowSet",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"📋 RowSet and Its Types"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:[e.jsx("code",{children:"RowSet"})," is an extension of the ",e.jsx("code",{children:"ResultSet"})," interface that provides additional flexibility and features. It is part of the ",e.jsx("code",{children:"javax.sql.rowset"})," package and offers both connected and disconnected ways to work with tabular data. RowSets are easier to use, scrollable, updatable, and even serializable – making them ideal for JavaBeans and web applications."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Debangshu"})," from Naihati is building a desktop application that needs to work offline. He can use ",e.jsx("code",{children:"CachedRowSet"})," to fetch data, close the connection, and still manipulate the data locally. Later, he can reconnect and sync changes."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"RowSet hierarchy",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧬 RowSet Hierarchy"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"250",y:"20",width:"100",height:"40",rx:"8",className:"stroke-indigo-500 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"270",y:"45",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"«interface»"}),e.jsx("text",{x:"270",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"RowSet"}),e.jsx("rect",{x:"30",y:"100",width:"100",height:"40",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"50",y:"125",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"JdbcRowSet"}),e.jsx("rect",{x:"150",y:"100",width:"100",height:"40",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"170",y:"125",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"CachedRowSet"}),e.jsx("rect",{x:"270",y:"100",width:"100",height:"40",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"290",y:"125",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"WebRowSet"}),e.jsx("rect",{x:"390",y:"100",width:"100",height:"40",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"410",y:"125",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"FilteredRowSet"}),e.jsx("rect",{x:"510",y:"100",width:"100",height:"40",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"530",y:"125",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"JoinRowSet"}),e.jsx("line",{x1:"300",y1:"60",x2:"200",y2:"100",className:"stroke-gray-400 dark:stroke-gray-500"}),e.jsx("line",{x1:"300",y1:"60",x2:"300",y2:"100",className:"stroke-gray-400 dark:stroke-gray-500"}),e.jsx("line",{x1:"300",y1:"60",x2:"400",y2:"100",className:"stroke-gray-400 dark:stroke-gray-500"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["All RowSet types extend the ",e.jsx("code",{children:"RowSet"})," interface, which itself extends ",e.jsx("code",{children:"ResultSet"}),"."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Types of RowSet",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📦 RowSet Variants"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsx("h3",{className:"text-xl font-bold text-indigo-600 dark:text-indigo-400",children:"JdbcRowSet"}),e.jsxs("p",{className:"text-sm mt-1",children:["A connected RowSet that wraps a ",e.jsx("code",{children:"ResultSet"}),". It maintains a connection to the database and provides scrollable/updatable capabilities even if the underlying ResultSet doesn't."]}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Use when you need a scrollable/updatable ResultSet."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsx("h3",{className:"text-xl font-bold text-emerald-600 dark:text-emerald-400",children:"CachedRowSet"}),e.jsx("p",{className:"text-sm mt-1",children:"A disconnected RowSet that caches data in memory. It can operate without a database connection, and changes can be synchronized back later. It is scrollable, updatable, and serializable."}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Ideal for offline or desktop applications."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsx("h3",{className:"text-xl font-bold text-sky-600 dark:text-sky-400",children:"WebRowSet"}),e.jsxs("p",{className:"text-sm mt-1",children:["Extends ",e.jsx("code",{children:"CachedRowSet"})," and adds the ability to read/write itself in XML format. This makes it easy to exchange data between different tiers or applications."]}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Great for web services and data exchange."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsx("h3",{className:"text-xl font-bold text-amber-600 dark:text-amber-400",children:"FilteredRowSet"}),e.jsxs("p",{className:"text-sm mt-1",children:["Allows filtering of rows based on a ",e.jsx("code",{children:"Predicate"})," without re-querying the database. Only rows that satisfy the filter are visible."]}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Useful for client-side filtering."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 md:col-span-2"),children:[e.jsx("h3",{className:"text-xl font-bold text-purple-600 dark:text-purple-400",children:"JoinRowSet"}),e.jsx("p",{className:"text-sm mt-1",children:`Allows you to combine data from multiple RowSets (which may come from different databases) into one virtual "joined" RowSet. It's like an in‑memory SQL join.`}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Powerful for combining data from multiple sources."})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Connected vs Disconnected",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔌 Connected vs Disconnected"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg",children:[e.jsx("p",{className:"font-bold text-center",children:"JdbcRowSet (Connected)"}),e.jsxs("svg",{viewBox:"0 0 200 100",className:"w-full",children:[e.jsx("rect",{x:"10",y:"20",width:"60",height:"40",rx:"4",fill:"#e0f2fe",stroke:"#0284c7"}),e.jsx("text",{x:"25",y:"45",fontSize:"8",fill:"#0284c7",children:"App"}),e.jsx("line",{x1:"70",y1:"40",x2:"120",y2:"40",stroke:"#0284c7",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"130",y:"20",width:"60",height:"40",rx:"4",fill:"#bbf7d0",stroke:"#16a34a"}),e.jsx("text",{x:"145",y:"45",fontSize:"8",fill:"#16a34a",children:"DB"})]}),e.jsx("p",{className:"text-xs text-center mt-1",children:"Always connected, holds resources"})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg",children:[e.jsx("p",{className:"font-bold text-center",children:"CachedRowSet (Disconnected)"}),e.jsxs("svg",{viewBox:"0 0 200 120",className:"w-full",children:[e.jsx("rect",{x:"10",y:"10",width:"60",height:"40",rx:"4",fill:"#e0f2fe",stroke:"#0284c7"}),e.jsx("text",{x:"25",y:"35",fontSize:"8",fill:"#0284c7",children:"App"}),e.jsx("line",{x1:"70",y1:"30",x2:"120",y2:"30",stroke:"#0284c7",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"130",y:"10",width:"60",height:"40",rx:"4",fill:"#bbf7d0",stroke:"#16a34a"}),e.jsx("text",{x:"145",y:"35",fontSize:"8",fill:"#16a34a",children:"DB"}),e.jsx("text",{x:"30",y:"70",fontSize:"8",fill:"#64748b",children:"Fetch data, then close"}),e.jsx("rect",{x:"10",y:"80",width:"60",height:"40",rx:"4",fill:"#e0f2fe",stroke:"#0284c7"}),e.jsx("text",{x:"25",y:"105",fontSize:"8",fill:"#0284c7",children:"App"}),e.jsx("rect",{x:"80",y:"80",width:"100",height:"40",rx:"4",fill:"#fed7aa",stroke:"#c2410c"}),e.jsx("text",{x:"110",y:"105",fontSize:"8",fill:"#c2410c",children:"Cached Data"})]}),e.jsx("p",{className:"text-xs text-center mt-1",children:"Disconnected, works offline"})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for RowSet",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Using JdbcRowSet (Connected)"}),e.jsx(t,{fileModule:f,title:"JdbcRowSetExample.java",highlightLines:[5,6,7,8,9,10,11,12,13,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using CachedRowSet (Disconnected)"}),e.jsx(t,{fileModule:S,title:"CachedRowSetExample.java",highlightLines:[6,7,8,9,10,11,12,13,14,15,16,17,18,19]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using WebRowSet (XML)"}),e.jsx(t,{fileModule:w,title:"WebRowSetExample.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using JoinRowSet (Combining Data)"}),e.jsx(t,{fileModule:k,title:"RowSetJoinExample.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," In the ",e.jsx("code",{children:"CachedRowSet"})," example, we close the connection after fetching, but we can still read and modify the data. Only when we call ",e.jsx("code",{children:"acceptChanges()"})," do we need a new connection. How is this useful in a web application?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Using ",e.jsx("code",{children:"CachedRowSet"})," without a connection when trying to sync changes – need a live connection."]}),e.jsx("li",{children:"Forgetting to set username/password for disconnected RowSets – they need credentials to reconnect."}),e.jsxs("li",{children:["Modifying a ",e.jsx("code",{children:"CachedRowSet"})," and not calling ",e.jsx("code",{children:"acceptChanges()"})," – changes are lost."]}),e.jsx("li",{children:"Assuming all RowSet implementations are thread-safe – they are not; synchronize externally."}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"WebRowSet"})," without handling XML parsing exceptions."]}),e.jsxs("li",{children:["Creating too many ",e.jsx("code",{children:"CachedRowSet"})," objects for large datasets – memory issues."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsxs("li",{children:["Use ",e.jsx("code",{children:"CachedRowSet"})," for data that needs to be displayed offline or passed between layers."]}),e.jsxs("li",{children:["Always close the connection after populating a ",e.jsx("code",{children:"CachedRowSet"})," to free resources."]}),e.jsx("li",{children:"Set the username, password, and URL before populating a disconnected RowSet."}),e.jsxs("li",{children:["For ",e.jsx("code",{children:"WebRowSet"}),", use the XML write/read for data exchange between heterogeneous systems."]}),e.jsxs("li",{children:["When using ",e.jsx("code",{children:"FilteredRowSet"}),", implement the ",e.jsx("code",{children:"Predicate"})," interface carefully."]}),e.jsxs("li",{children:["Prefer ",e.jsx("code",{children:"JoinRowSet"})," over manual in‑memory joins for cleaner code."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Serialization:"})," ",e.jsx("code",{children:"CachedRowSet"})," is serializable – you can save it to disk or send over network."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Batch updates:"})," ",e.jsx("code",{children:"CachedRowSet"})," can accumulate changes and apply them in a batch when ",e.jsx("code",{children:"acceptChanges()"})," is called."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Event handling:"})," RowSet supports listeners to track cursor movements and changes."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Metadata:"})," You can retrieve metadata from a RowSet even when disconnected."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Abhronila's trick:"})," Use ",e.jsx("code",{children:"CachedRowSet"})," as a data source for JasperReports or other reporting tools – it's lightweight and portable."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," RowSet bridges the gap between ResultSet and full‑blown ORM frameworks. It's a powerful tool that many students overlook. Emphasize that",e.jsx("code",{children:"CachedRowSet"})," is especially useful in desktop and web applications where you don't want to keep database connections open.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Swadeep, think of CachedRowSet as taking a photo of your data – you can look at it anywhere, but to update the original, you need to go back to the studio (database)."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand the difference between RowSet and ResultSet."}),e.jsx("li",{children:"✔️ I know the five types of RowSet and their use cases."}),e.jsx("li",{children:"✔️ I can use JdbcRowSet to get a scrollable/updatable ResultSet."}),e.jsx("li",{children:"✔️ I can fetch data into a CachedRowSet and work offline."}),e.jsx("li",{children:"✔️ I can write/read a WebRowSet to/from XML."}),e.jsx("li",{children:"✔️ I am aware of common pitfalls and best practices."})]})})]})]})]})},_=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),v=`import java.sql.*;\r
\r
public class ScrollableResultSet {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement(\r
                     ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                     ResultSet.CONCUR_READ_ONLY);\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            // Move to last row to get row count\r
            rs.last();\r
            int rowCount = rs.getRow();\r
            System.out.println("Total rows: " + rowCount);\r
\r
            // Move to first row\r
            rs.first();\r
            System.out.println("First row: " + rs.getString("name"));\r
\r
            // Move to row 2 using absolute\r
            rs.absolute(2);\r
            System.out.println("Row 2: " + rs.getString("name"));\r
\r
            // Move back one row using relative\r
            rs.relative(-1);\r
            System.out.println("After relative(-1): " + rs.getString("name"));\r
\r
            // Check if first\r
            System.out.println("Is first? " + rs.isFirst());\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,R=`import java.sql.*;\r
\r
public class UpdatableResultSet {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement(\r
                     ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                     ResultSet.CONCUR_UPDATABLE);\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            // Update the city of the first row\r
            if (rs.next()) {\r
                System.out.println("Updating: " + rs.getString("name"));\r
                rs.updateString("city", "Kolkata");\r
                rs.updateRow(); // important: actually update the database\r
                System.out.println("City updated to Kolkata.");\r
            }\r
\r
            // Verify update\r
            rs.beforeFirst();\r
            while (rs.next()) {\r
                System.out.printf("%d: %s, %s%n", rs.getInt("id"), rs.getString("name"), rs.getString("city"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,C=`import java.sql.*;\r
\r
public class InsertRowResultSet {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement(\r
                     ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                     ResultSet.CONCUR_UPDATABLE);\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            // Move to insert row\r
            rs.moveToInsertRow();\r
\r
            // Set values for the new row\r
            rs.updateString("name", "Rohan");\r
            rs.updateInt("age", 22);\r
            rs.updateString("city", "Delhi");\r
            // id is auto-generated, so we don't set it\r
\r
            // Insert the row\r
            rs.insertRow();\r
            System.out.println("New row inserted.");\r
\r
            // Move back to the current row (optional)\r
            rs.moveToCurrentRow();\r
\r
            // Display all rows to confirm\r
            rs.beforeFirst();\r
            while (rs.next()) {\r
                System.out.printf("%d: %s%n", rs.getInt("id"), rs.getString("name"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,O=`import java.sql.*;\r
\r
public class DeleteRowResultSet {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement(\r
                     ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                     ResultSet.CONCUR_UPDATABLE);\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            // Delete the row with id = 2 (or any specific row)\r
            while (rs.next()) {\r
                if (rs.getInt("id") == 2) {\r
                    rs.deleteRow();\r
                    System.out.println("Row with id 2 deleted.");\r
                    break;\r
                }\r
            }\r
\r
            // Show remaining rows\r
            rs.beforeFirst();\r
            while (rs.next()) {\r
                System.out.printf("%d: %s%n", rs.getInt("id"), rs.getString("name"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,D=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Scrollable and Updatable ResultSet",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🔄 Scrollable and Updatable ResultSet"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["By default, a ",e.jsx("code",{children:"ResultSet"})," is ",e.jsx("strong",{children:"forward‑only"})," and ",e.jsx("strong",{children:"read‑only"}),". However, JDBC allows you to create ",e.jsx("code",{children:"Statement"})," objects that produce",e.jsx("strong",{children:" scrollable"})," (can move backwards, jump to rows) and ",e.jsx("strong",{children:"updatable"}),"(can modify data directly through the ",e.jsx("code",{children:"ResultSet"}),") result sets. This gives you more flexibility when navigating and editing data."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Tuhina"})," from Shyamnagar wants to build an admin panel where she can browse student records, move to the last page, edit a record, and delete another – all without writing separate SQL statements. Scrollable and updatable ResultSets make this possible."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Scrollable types",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧭 Scrollable ResultSet Types"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsxs("p",{className:"mb-3",children:["When creating a ",e.jsx("code",{children:"Statement"})," or ",e.jsx("code",{children:"PreparedStatement"}),", you can specify two constants:"]}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{children:"ResultSet.TYPE_FORWARD_ONLY"})," – default, can only move forward."]}),e.jsxs("li",{children:[e.jsx("code",{children:"ResultSet.TYPE_SCROLL_INSENSITIVE"})," – can scroll in any direction, but does not reflect changes made by others (insensitive to database modifications)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"ResultSet.TYPE_SCROLL_SENSITIVE"})," – scrollable and reflects changes made by others (sensitive). Not all databases support this."]})]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("strong",{children:"Navigation methods:"})," ",e.jsx("code",{children:"previous()"}),", ",e.jsx("code",{children:"first()"}),", ",e.jsx("code",{children:"last()"}),",",e.jsx("code",{children:"absolute(int)"}),", ",e.jsx("code",{children:"relative(int)"}),", ",e.jsx("code",{children:"beforeFirst()"}),", ",e.jsx("code",{children:"afterLast()"}),",",e.jsx("code",{children:"isFirst()"}),", ",e.jsx("code",{children:"isLast()"}),", ",e.jsx("code",{children:"getRow()"}),"."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Updatable ResultSet",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"✏️ Updatable ResultSet"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("p",{className:"mb-3",children:"To make a ResultSet updatable, specify the concurrency mode:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{children:"ResultSet.CONCUR_READ_ONLY"})," – default, cannot update."]}),e.jsxs("li",{children:[e.jsx("code",{children:"ResultSet.CONCUR_UPDATABLE"})," – allows updates, inserts, and deletes directly on the ResultSet."]})]}),e.jsx("p",{className:"mt-3",children:e.jsx("strong",{children:"Update methods:"})}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"updateXxx(column, value)"})," – updates the current row's column (not yet sent to DB)."]}),e.jsxs("li",{children:[e.jsx("code",{children:"updateRow()"})," – sends the update to the database."]}),e.jsxs("li",{children:[e.jsx("code",{children:"insertRow()"})," – inserts a new row after using ",e.jsx("code",{children:"moveToInsertRow()"}),"."]}),e.jsxs("li",{children:[e.jsx("code",{children:"deleteRow()"})," – deletes the current row."]}),e.jsxs("li",{children:[e.jsx("code",{children:"cancelRowUpdates()"})," – cancels updates to the current row."]}),e.jsxs("li",{children:[e.jsx("code",{children:"refreshRow()"})," – refreshes the row from the database."]})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Scrollable navigation demo",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🎯 Navigating a Scrollable ResultSet"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"50",y:"20",width:"500",height:"120",rx:"8",className:"stroke-indigo-300 dark:stroke-indigo-700 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("line",{x1:"50",y1:"50",x2:"550",y2:"50",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"50",y1:"80",x2:"550",y2:"80",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"50",y1:"110",x2:"550",y2:"110",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("text",{x:"70",y:"40",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"ID"}),e.jsx("text",{x:"200",y:"40",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Name"}),e.jsx("text",{x:"70",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"1"}),e.jsx("text",{x:"200",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Swadeep"}),e.jsx("text",{x:"70",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"2"}),e.jsx("text",{x:"200",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Tuhina"}),e.jsx("text",{x:"70",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"3"}),e.jsx("text",{x:"200",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Abhronila"}),e.jsx("path",{d:"M20 100 L40 95 L40 105 Z",fill:"green",className:"dark:fill-green-400",children:e.jsx("animateMotion",{path:"M0 0 L0 -30 L30 0 L0 30 L0 0",dur:"4s",repeatCount:"indefinite"})}),e.jsx("path",{d:"M300 150 L300 140 L295 145 M300 140 L305 145",stroke:"blue",fill:"none"}),e.jsx("text",{x:"260",y:"180",className:"text-xs fill-blue-600",stroke:"none",children:"absolute(3)"}),e.jsx("text",{x:"260",y:"195",className:"text-xs fill-blue-600",stroke:"none",children:"previous()"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["With scrollable ResultSet, you can move to any row directly (",e.jsx("code",{children:"absolute"}),"), go backwards (",e.jsx("code",{children:"previous"}),"), or jump relative to current (",e.jsx("code",{children:"relative"}),")."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for scrollable and updatable ResultSet",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Scrollable ResultSet Navigation"}),e.jsx(t,{fileModule:v,title:"ScrollableResultSet.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Updatable ResultSet (Update Existing Row)"}),e.jsx(t,{fileModule:R,title:"UpdatableResultSet.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Inserting a New Row via ResultSet"}),e.jsx(t,{fileModule:C,title:"InsertRowResultSet.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,16,17,18]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Deleting a Row via ResultSet"}),e.jsx(t,{fileModule:O,title:"DeleteRowResultSet.java",highlightLines:[5,6,7,8,9,10,11,12]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," After calling ",e.jsx("code",{children:"updateXxx()"}),", you must call",e.jsx("code",{children:"updateRow()"})," to persist changes. What happens if you move to another row without calling",e.jsx("code",{children:"updateRow()"}),"?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Assuming all databases support scrollable/updatable ResultSets – some drivers may not, or may have limitations."}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"TYPE_SCROLL_SENSITIVE"})," without checking database support – can lead to unexpected behavior."]}),e.jsxs("li",{children:["Forgetting that the ResultSet must be created with ",e.jsx("code",{children:"CONCUR_UPDATABLE"})," to call update methods."]}),e.jsxs("li",{children:["Modifying a row without being positioned on a valid row (e.g., after ",e.jsx("code",{children:"afterLast()"}),")."]}),e.jsxs("li",{children:["Not calling ",e.jsx("code",{children:"updateRow()"})," after updates – changes are lost."]}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"moveToInsertRow()"})," and forgetting to move back (",e.jsx("code",{children:"moveToCurrentRow()"}),") – leads to confusion."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Only request scrollability/updatability when needed – it adds overhead."}),e.jsxs("li",{children:["Prefer ",e.jsx("code",{children:"TYPE_SCROLL_INSENSITIVE"})," for most use cases – better performance and wider support."]}),e.jsxs("li",{children:["Always check if the ResultSet is scrollable/updatable using ",e.jsx("code",{children:"getType()"})," and ",e.jsx("code",{children:"getConcurrency()"}),"."]}),e.jsxs("li",{children:["After inserting a row, call ",e.jsx("code",{children:"moveToCurrentRow()"})," if you need to continue working on the current row."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"refreshRow()"})," to reload a row if you suspect it has been updated by another transaction."]}),e.jsx("li",{children:"Keep transactions short when using updatable ResultSets to avoid locking issues."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Scrollable + Updatable = Powerful UI:"})," Build data grids that allow inline editing and navigation."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Row count:"})," Use ",e.jsx("code",{children:"last()"})," then ",e.jsx("code",{children:"getRow()"})," to get total rows without counting."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Batch updates:"})," Combine with batch processing for multiple updates via ResultSet."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Check driver capabilities:"})," Use ",e.jsx("code",{children:"DatabaseMetaData.supportsResultSetType()"})," and ",e.jsx("code",{children:"supportsResultSetConcurrency()"}),"."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debangshu's trick:"})," In a paginated web app, use ",e.jsx("code",{children:"absolute(startRow)"})," and loop forward to fetch a page – avoid large result sets in memory."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Many students think ResultSets are just for reading. Emphasize that scrollable and updatable ResultSets are a powerful feature for desktop-style applications, but they come with performance costs and may not be suitable for web apps with thousands of concurrent users.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of a default ResultSet as a one‑way street – you can only go forward. A scrollable ResultSet is like a city map – you can go anywhere, but you need a better car (database support)."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand the difference between forward‑only, scroll‑insensitive, and scroll‑sensitive ResultSets."}),e.jsxs("li",{children:["✔️ I know how to create a scrollable ResultSet using ",e.jsx("code",{children:"Statement"})," constants."]}),e.jsxs("li",{children:["✔️ I can navigate using ",e.jsx("code",{children:"previous()"}),", ",e.jsx("code",{children:"absolute()"}),", ",e.jsx("code",{children:"relative()"}),", etc."]}),e.jsx("li",{children:"✔️ I can update a row in the ResultSet and persist changes."}),e.jsx("li",{children:"✔️ I can insert and delete rows via the ResultSet."}),e.jsx("li",{children:"✔️ I am aware of database support and common pitfalls."})]})})]})]})]})},A=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));export{T,B as a,E as b,_ as c,A as d};
