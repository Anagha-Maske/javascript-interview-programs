function removeDuplicateCharacter(str)
{
   let resultString='';
   for(let char of str)
   {
    if(!resultString.includes(char))
    {
        resultString=resultString+char;
    }
    
}
return resultString;
   
}
console.log(removeDuplicateCharacter('Ashwini'))