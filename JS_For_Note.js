function exter_function() {
    document.getElementById("external_test").innerText = "External_Function_Tested";

}

/*var x = 10;
var y = '10';
if (x == y) console.log('2 Yes');
else console.log('2 No');
if (x === y) console.log('3 Yes');
else console.log('3 No');*/
var a = "10";
var b = "10";
var c = a * b;
var c1 = a / b;
var c2 = a - b;
var c3 = a + b;
//console.log("c:" + c + " c1: " + c1 + " c2: " + c2 + " c3: " + c3);
var arrsort = [-5, -70, 40, 100, 1, 5, 25, 10];
console.log(arrsort.sort());
console.log(arrsort.sort(function(a, b) { return a - b }));