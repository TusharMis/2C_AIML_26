let data = [10,20,30,40]
function Sum(...ags){
    let sum = 0;
    for(let i of ags){
        sum = sum +i;
    }
    console.log(sum)
}
Sum(...data)
console.log(...data)
console.log(data)