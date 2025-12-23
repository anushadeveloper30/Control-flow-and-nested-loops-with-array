// Control Flow

let cleanestCity = ['Islamabad', 'Karachi','Lahore','Peshawar','Quetta']; 
let cityName = prompt('Enter your City Name').toLowerCase();
let flag = false;

for (let i = 0; i < cleanestCity.length; i++){ 
    if (cityName === cleanestCity[i].toLowerCase()){
        flag = true; 
        alert('Its one of the cleanest city of Pakistan');
        break; 
    }
}

if (!flag){
    alert('Its not in the list');
}

// Nested Loops with Arrays

let firstName = ['anusha','aiman','ifra','komal','zoha'];
let lastName = ['khan','sheikh','awan','qureshi','butt','rajut','jutt'];
let fullName = [];

for(let i = 0; i < firstName.length; i++){
    for (let j = 0; j < lastName.length; j++) {
        fullName.push(firstName[i] + " " + lastName[j]);
    }
};
console.log(fullName);


let data1 = 'anusha';
let data2 = 'anusha';

console.log(data1 === data2); // true

// Upper case,lower case & length

let upperValue = 'anusha akhter';
let lowerValue = 'IFRA AKHTER';

console.log(upperValue.length);
console.log(lowerValue.length);

console.log(upperValue.toUpperCase());
console.log(lowerValue.toLowerCase());





