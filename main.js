let option = prompt("Select operations: \n 1 Basic arthimetic (+,-,/,*),\n 2 convert currency (US dollar to Npr or Npr to dollar) \n 3 Weight converter (kg to gram),\n 4 temperature conversion (celcius to farenheit) \n  Enter your choice:1/2/3/4");

switch (option) {
    case '1':
        let num1 = parseFloat(prompt("enter the first number "));
        let num2 = parseFloat(prompt("enter the second  number "));
        let operation = prompt("enter the operation you want => +, -, / ,*");
        let result;
        if (operation == '+') { result = num1 + num2; }

        else if (operation == '-') { result = num1 - num2; }

        else if (operation == '/') {
            //using ternary operator to check if the user gives the input zero the number cannot be divided  
            result = num2 === 0 ? "cannot divide by zero" : num1 / num2;

        }

        else if (operation == '*') { result = num1 * num2; }

        alert("result is : " + result);
        break;



    case '2':
        let currency = parseFloat(prompt("enter the amount "));
        let exchangerate = 149.41
        let convert = prompt("enter 1 to convert to Dollar and 2 to convert to Npr ");
        let converted;
        if (convert == '1') {
            converted = currency / exchangerate;
            alert("the rate of exchange in Dollar is  " + converted);
        }
        else if (convert == '2') {
            converted = currency * exchangerate;
            alert("the rate of exhange in  Npr is " + converted);
        }
        break;


    case '3':
        let kg = parseFloat(prompt("enter your weight in kg"));
        // as 1kg = 1000 gram
        let gram = 1000;
        let kgtogram = kg * gram;
        alert("your weight in gram is : " + kgtogram);



    case '4':
        let celsius = parseFloat(prompt("enter the degree in celsius"));
        // 1deg celcius is 33.8 farenheit
        // simple double the celcius and add 30 
        // let farenheit=33.8;
        fahrenheit = (celsius * 2) + 30;
        alert("the " + celsius + " degree celcius  is " + fahrenheit + " degree fahrenheit");
        break;

    default:
        alert("invalid option");


}

