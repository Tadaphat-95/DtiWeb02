// 2. Loop/Interation/Repeation ทำซ้ำ 
// รู้จำนวนในการทำซ้ำ หรือ ไม่รู้จำนวนในการทำซ้ำ
// while, do-while, for
// Expression นิพจน์ คือ ตัวแปร,ค่าคงที่,การคำนวณ,ฟังก์ชั่น
let i = 1 
while(i <= 5 ){
    //console.log('SAU...')
    console.log(i + i + ' SAU')
    console.log(`${i} ${i} SAU`) //backtick ` Alt+9+6
    i = i + 1; //++i , i++ , i += 1 
}
//------------
console.log('----------------------')
let j = 1 
do{
    console.log(`${i} SAU`)
    j = j + 1
}while(j <= 5)
//-----------------
console.log('----------------------')
for(let k = 1; k <= 5 ; k++){
    console.log(`${k} SAU`)
}