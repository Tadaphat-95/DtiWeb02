//break, continue ใน Loop
for(let a = 1; a <= 5 ; a++){
    if(a == 3){
        break
    }
}
console.log('------------------------')
for(let b = 1 ; b <= 5 ; b++){
    if(b == 3){
        continue
    }
    console.log(`${b} SAU`)
}