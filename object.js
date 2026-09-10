let name = "Tushar"
let roll = 122;

// let Student = {
//     name : name,
//     roll : roll
// }
let student = {
    name, 
    roll,

     display(){
        console.log(this.name, this.roll);
    }

}
student.display()