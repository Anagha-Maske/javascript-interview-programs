function findEvenNo(array)
{
    let temp=[];
    for (let n of array)
    {
        if (n%2 === 0)
        {
            temp.push(n);

        }
    }
    return temp;
}
console.log(findEvenNo([12,3,45,6,8,90]))