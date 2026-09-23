class Student {  
    constructor(name, rollNum, marks){
      this.name = name;
      this.rollNum = rollNum;
      this.marks = marks;
   }

   showDetails(){
    console.log("Name", this.name)
    console.log("Roll num", this.rollNum)
    console.log("Marks", this.marks)
   }
}

let s1 = new Student("tushar", 23, 90)
s1.showDetails()