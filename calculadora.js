// -- Calculadora de salario semanal--
//a. Una variable que indique cuantas horas trabajó en la semana
//b. Una variable con el pago por hora
//c. Si trabajó más de 40 horas, las horas extra deben pagarse al 150% del valor normal

//1. Declaramos variables
let horas = 45;
const pago = 50;

let pago_extra = pago + (pago * 1.5);
let horas_extra = 0;
let total_pago = 0;

//2. Calculamos horas
if(horas > 40){
    horas_extra = horas - 40;
    horas = 40;
}

//3. Calculamos total
total_pago = horas * pago;
total_pago += horas_extra * pago_extra;   

console.log(" -- Salidas --");
console.log(`Horas trabajadas: ${horas + horas_extra}`);
console.log(`Horas extras trabajadas: ${horas_extra}`);
console.log(`Pago por hora: $${pago}`);
console.log(`Pago por horas extra: $${pago_extra}`);
console.log(`Total a pagar: $${total_pago}`);


