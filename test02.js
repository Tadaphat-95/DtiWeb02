// Control Flow - Control Statement
// 1. Selection/Condition/Decision เลือกทำ คือ พิสูจน์ก่อนที่จะทำอะไร
// พิสูนจ์ครั้งเดียว จริงทำ เท็จไม่ทำ if
let data1 = 10
if (data1 > 20 || data1 < 50){
    console.log('Wow...')
}

// พิสูนจ์ครั้งเดียว จริงทำ เท็จก็ทำ if-else
let data2 = 55
if(data2 % 10 >= 5){
    console.log('Wow....')
}else{
    console.log('Not Wow....')
}
// พิสูนจ์หลายครั้ง if-else-if , switch-case
let score = 15
if(score >= 80){
    console.log('A')
}else if(score >= 70){
    console.log('B')
}else if(score >= 60){
    console.log('C')
}else if(score >= 50){
    console.log('D')
}else{
    console.log('F')
}

let data4 = 1115
switch(data4){
    case 191 : console.log('Call 191'); break
    case 1112 : console.log('Call Pizza'); break
    case 1115 : console.log('KFC') , console.log ('The Pizza') ; break
    case 1170 : console.log('จส.100') ; break
}

