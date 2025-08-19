// ตัวแปร variable
var data = 10 // Global
data1 = 20
let data2 = 50 // Local
data2 = 60
const data3 = 100 // Local คงที่
// data3 = 200 error

console.log(data1)
console.log(data2)
console.log(data3)
{
    let data4 = 555
    console.log(data4)
    console.log(data3)
}

// console.log (data4) error
console.log(data3)