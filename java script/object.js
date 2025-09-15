let stud_detail = new Object();
stud_detail. name= "CENA";
stud_detail.rollno =101;
stud_detail.marks=80;
console.log("student name:"+  stud_detail. name);
console.log("Roll no:"+ stud_detail.rollno);
console.log("Marks:"+ stud_detail. marks);



function Employee(name, lastname, age, Education){
    this.firstname=name;
    this.lastname=lastname;
    this.age=age;
    this.Education=Education;

}
let stud_details = new Object();
    stud_details.name = "Muneeb";
    stud_details.rollno = 101;
    stud_details.marks = 80;

    console.log("Student Name: " + stud_details.name);
    console.log("Roll No: " + stud_details.rollno);  
    console.log("Marks: " + stud_details.marks);

   
    function Employee(name, lastName, age, education) {
        this.firstName = name;
        this.lastName = lastName;
        this.age = age;
        this.education = education; 
    }

    let employee1 = new Employee("Muneeb", "Mujtaba", 40, "Matric");
    let employee2 = new Employee("Ali", "Khan", 30, "Intermediate");

   
    document.write("<h3>Employee 1</h3>");
    document.write("Name: " + employee1.firstName + "<br>");
    document.write("Age: " + employee1.age + "<br>");
    document.write("Education: " + employee1.education + "<br><br>");

    document.write("<h3>Employee 2</h3>");
    document.write("Name: " + employee2.firstName + "<br>");
    document.write("Age: " + employee2.age + "<br>");
    document.write("Education: " + employee2.education + "<br>");