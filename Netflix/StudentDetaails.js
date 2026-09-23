// class Student {  
//     constructor(name, rollNum, marks){
//       this.name = name;
//       this.rollNum = rollNum;
//       this.marks = marks;
//    }

//     static showDetails(){
//     console.log("Name", this.name)
//     console.log("Roll num", this.rollNum)
//     console.log("Marks", this.marks)
//    }
// }

// Student("Tushr", 43, 60)
// Student.showDetails()
class Student {
    constructor(name, rollNum, marks) {
        this.name = name;
        this.rollNum = rollNum;
        this.marks = marks;
    }

    static Eligibility(){
        if(Student.marks >= 40){
            console.log("Student pass! " );

        }
        else{
            console.log("Fail! ");
        }
    }

    static showDetails() {
        console.log("Name:", Student.name);
        console.log("Roll Num:", Student.rollNum);
        console.log("Marks:", Student.marks);
    }
}

Student.name = "Tushar";
Student.rollNum = 43;
Student.marks = 60;
Student.showDetails();
Student.Eligibility();