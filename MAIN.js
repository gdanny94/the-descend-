function descendingOrder(n){
  //given a postive integer. 
  //return num in descending order
  // 68392 = 98632
  //take string and split
  //sort in descending order
  //join into new string

  let s = Number(String(n).split('').sort((a,b) => b-a).join(''))
    

   return s

}
console.log(descendingOrder(68392))//98632
console.log(descendingOrder(2026))//6220