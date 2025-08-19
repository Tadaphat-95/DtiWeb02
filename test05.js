//Function คือ การทำงานหนึ่ง ที่จะไม่ทำหากไม่เรียกใช้ call function
//Function 4 ประเภท
//1. no parameter no return
function showHi(){
    console.log('Hi hi hi...')
}
showHi()

//2. have parameters no return
function sumNumberAndShow(n1 , n2){
    console.log(`${n1} + ${n2} = ${n1 + n2}`)
}
sumNumberAndShow(10 , 20) // argument คืิอ ค่าที่ส่งไปให้ parameter
sumNumberAndShow(100 , 200)
