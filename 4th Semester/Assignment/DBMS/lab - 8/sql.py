import mysql.connector


db = mysql.connector.connect(
    host='localhost',
    user='root',
    password='admin'
)

cursor = db.cursor()


cursor.execute("CREATE DATABASE IF NOT EXISTS school_db")
cursor.execute("USE school_db")

cursor.execute("""
    CREATE TABLE IF NOT EXISTS student (
        Roll_no INT PRIMARY KEY,
        Name VARCHAR(100),
        BirthDate DATE,
        Gender CHAR(1),
        City VARCHAR(50)
    )
""")


sql_insert = "INSERT INTO student (Roll_no, Name, BirthDate, Gender, City) VALUES (%s, %s, %s, %s, %s)"
values = [
    (101, 'Aditi Sharma', '2005-05-12', 'F', 'Mumbai'),
    (102, 'Rohan Verma', '2004-11-20', 'M', 'Delhi'),
    (103, 'Sanya Iyer', '2005-01-15', 'F', 'Chennai'),
    (104, 'Arjun Mehta', '2004-08-30', 'M', 'Bangalore'),
    (105, 'Kabir Singh', '2005-03-22', 'M', 'Pune')
]


cursor.executemany(sql_insert, values)
db.commit()  
print(f"{cursor.rowcount} rows inserted successfully.\n")


print("--- Student Relation Details ---")
cursor.execute("SELECT * FROM student")


rows = cursor.fetchall()


for row in rows:
    print(f"Roll No: {row[0]} | Name: {row[1]} | DOB: {row[2]} | Gender: {row[3]} | City: {row[4]}")


cursor.close()
db.close()