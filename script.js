function generatePassword(length, lowercase, upperCase, numbers, symbols) {
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz'
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const numbersChars  = '0123456789'
    const symbolsChars  = '!@#$%*-=+'

    let allowChars = ''
    let password = ''
    allowChars += lowercase ? lowerCaseChars : ''
    allowChars += upperCase ? upperCaseChars : ''
    allowChars += numbers ? numbersChars : ''
    allowChars += symbols ? symbolsChars : ''

    if(length<= 0 || allowChars.length === 0) {
        return `At least 1 must be password length`
    }

}