let fullName = "Nnamani Ann"
let regexName = /^[A-Za-z\s]+$/
let regex= /[A-Za-z\s]/
let result = fullName.match(regex)
console.log(result)

let phoneNumber = "08169509636"
let regexPhone = /^0\d{10}$/
let phoneResult = regexPhone.test(phoneNumber) 

let universityName = "@university.edu"

let emailGeneration =result && phoneResult ? fullName.toLowerCase().split(' ').join(' ') + "_" + phoneNumber.slice(7) + universityName : "Invalid!"

let isValid =result && phoneResult ? 'Your email generation is successful: ${emailGeneration}' : 'Error validating email'

console.log(isValid)