

function vowelCount(str)
{
    let count =0;
    let vowel="aeiouAEIOU";
    let vowels="";
    for(let i of str )
    {
    if (vowel.includes(i))
    {
        count++;
        vowels =vowels+i;
    }
}
return vowels;
}
console.log(vowelCount('shourya'))
