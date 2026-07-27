function findLargestNo (array)
{
    let max=array[0];
    for (let n of array)
    {
        if( max <= n)
        {

            max=n;

        }
    }
    return max;
}
let arr=[32,33,67,89,44,99]
console.log(findLargestNo(arr));
