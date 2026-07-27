function revStr(str)
{
    return str.split("")//split into array
    .reverse()//rev the array
    .join('')//again convert back into the strig
}
console.log(revStr("Empire"))
