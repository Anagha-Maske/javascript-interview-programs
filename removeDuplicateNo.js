function removeDuplicateNO(array)
{
    // const uniqueArray=[...new Set(array)]
    // return uniqueArray
    let temp=[];
    for(let n of array)
    {
        if(!temp.includes(n))
        {
            temp.push(n);
        }
    }
    return temp
}
console.log(`The Unique array is here--${removeDuplicateNO([1,2,2,3,3,3,4,4,4,4,5,1,1,1,5])}`)
