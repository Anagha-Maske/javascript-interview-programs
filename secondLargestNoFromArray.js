// Problem:Find the second largest number in the array.
// Input:[2,4,-1,0,2,1,6,9,0]
// Output:6

function findSecondLargestNo(arr)
{
let largestNo=-Infinity;
let secondLargestNo=-Infinity;

for(let n of arr)
{
    if (n>largestNo)
    {
        secondLargestNo=largestNo;
        largestNo=n;

    }
    else if(n>secondLargestNo && n!== largestNo)
    {
        secondLargestNo=n;

    }
}
return secondLargestNo;
}
console.log(findSecondLargestNo([2,16,9,2,1]));