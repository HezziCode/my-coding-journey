function myIntroduction() {
    console.log("hello my name is M_Huzaifa");
    console.log("I am from Pakistan");
    console.log("I am a software engineer");

}


myIntroduction();

console.log("What is 2+2");
console.log("2+2");


myIntroduction();
myIntroduction();
myIntroduction();


console.log("--------------------------------------")


function myIntroductionWithParameters(name:string, country:string, job:string): void{
   
    console.log("hello my name is", name);
    console.log("I am from" .concat (country)); 
    console.log("I am a" + job);
    console.log("--------------------");
   }


   myIntroductionWithParameters('Alishba', ' Pakistan', ' Web developer');
   myIntroductionWithParameters('vikram', ' india', ' Software Engineer') ;
   myIntroductionWithParameters('Huzaifa', ' Pakistan', ' Software Developer');


   function myIntroductionWithDefaultParameters(name:string, country:string = ' Pakistan', job:string = ' Software engineer'): void{

    console.log("hello my name is", name);
    console.log("I am from" .concat (country)); 
    console.log("I am a" + job);
    console.log("--------------------");

   }
   
   myIntroductionWithDefaultParameters('kinza');
   myIntroductionWithDefaultParameters('mr_faiz_ahmed',' dubai',' actor & wrestler');
   
   
   function myIntroductionWithOptionalParameters(name: string, country?: string, job?: string,): void {
    console.log("Hello my name is", name);
    console.log("I am from" .concat ());
    
     

   {
    if (job) 
        console.log("I am a" + job);
}

    console.log("----------------------------------");

   }
     
myIntroductionWithOptionalParameters('Abbas', ' Pakistan',);
myIntroductionWithOptionalParameters('Hasan', ' Pakistan', ' sales');

function cupsToGrams(cups: number): number {
    return cups * 250;

}
const result = cupsToGrams(5);
console.log(result + " grams");
console.log(cupsToGrams(10));

console.log("----------------------------");




const myJob = function (): void {

    console.log("I am a software Engineer");
    console.log("----------------------------");
}

myJob();




function myJob2(): void {
    console.log("I am a Senior Software Engineer");
    console.log("----------------------------");
}


myJob2();

(
    function (): void {
        console.log("This is Self Invoking Function");
        console.log("-------------------------------");


    }

)();



const multiply = (num1:number, num2:number) => {return num1 * num2}

const addition = (num1:number, num2:number) => {return num1 + num2}

const result2 = multiply(5, 10);
const result3 = addition(5, 10);
console.log(result2);
console.log(result3);

console.log("-------------------------------");


console.log(1,2,3,4,5,6,1,13,43,34,58,);

const sumAllNumbers = (...myNumbers: number[]): number | void => {
    

   let total =0;

   for (const num of myNumbers) {
    total += num;

}
  

    return  total;
}

const result4: number | void = sumAllNumbers( 1,2,3,4,5,6,1,13,43,34,58,);

console.log('Sum of All numbers is:' + result4);





