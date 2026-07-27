function checkPalindrome(str)
{
let value=str.split('').reverse().join("");
if (str === value)
{
    return console.log('The given string is Palindrome ');
}
else
{
    return console.log('The given string is NOT Palindrome ');
}

}
checkPalindrome('yay');
