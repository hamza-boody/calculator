// let a=["hamza","ahmed","mohamed","omar","adam"]

// let l=[1,2,3]
// //  console.log(l)

//   a.splice(1,3)
//   document.write(a)
//    document.write( `${a.push(4)}`)
//      document.write(` ${a.pop(4)}`)
//      document.write(`${a.unshift("atteya")}`)
//     document.write(` ${a.shift()}`)
//  a.splice(0,2,"yassin")
//    document.write(`${a.sort()}`)
//    document.write( `${a.reverse()}`)
//    document.write(`${a.includes("ahmed",1,4,)}`)
//   document.write(`${a.indexOf("ahmed")}`)
//    document.write(`${a.slice((l),1,4)}`)
  





// filter

// let numbers=[1,2,3,4,5,6]
// let evenNumbers=numbers.filter(num => num %2===0)
// console.log(evenNumbers)

// contact

// let arr1=["html","js","css"]
// let arr2=["English","german","french"]
// let arr3=arr1+arr2

// console.log(arr3)

// //ForEach

// let colors=["red","yellow","blue"]

// colors.forEach((color,
//   index)=>{
//     console.log(index +":"+color)})



//    let fruits=["apple","kiwi","pinapple"];
//    for (let fruit of fruits){console.log(fruit);}




//   let numbers=[1,2,3,4]

//   let sum =numbers.reduce((acc,curr) => acc+curr,0)
//   console.log(sum)




// document.write("Original Array")
// let numbers =[10,20,30,40,50,]  





// for (let i=0; i<numbers.length;i++){

//     document.write(`<center>${numbers[i]}</center><br>`)
// }
// document.write("doublednumbers")
// let doublednumbers=[];
//      numbers.forEach(number => { 

//         doublednumbers.push(number * 2)
//      }





// )

// document.write(`<center>${doublednumbers}</center><br>`)






// document.write("Filter")

// let evenNumbers=numbers.filter(num => num > 15)
// document.write(`<center>${evenNumbers}</center><br>`)

// document.write("Reduce")

//  let sum =numbers.reduce((acc,curr) => acc+curr,0)
//  document.write(`<center>${sum}</center><br>`)

//  document.write("For Of")
//     for (const num of evenNumbers) {
//         document.write(`<center>${num}</center>`); // Print each number in the filtered array
//       }




// let A = document.getElementById("x") 


// A.innerHTML="Hello"
// A.style.color="black"

// let B=document.getElementsByClassName("t")[0]

// B.style.color="yellow"



// let c = document.getElementsByTagName("p");
// alert("Number of <p> elements: " + c.length);






// let d=document.body.style.backgroundColor=" rgb(25, 157, 209)"




// let e = document.getElementById("y") 



// e.style.color="silver"




// let f=document.getElementsByClassName("z")[0]
// f.style.color="white"

// let img=document.images[0]

// img.src="OIP.webp"

// console.log(img)



// let link=document.links[0]

// link.href="https://youtube.com/"

// link.innerHTML="youtube"

// console.log(link)


function appendValue(value) {
    const display = document.getElementById('display');
    display.value += value;
  }
  
  function clearDisplay() {
    const display = document.getElementById('display');
    display.value = '';
  }
  
  function calculate() {
    const display = document.getElementById('display');
    try {
      display.value = eval(display.value);
    } catch (error) {
      display.value = 'Error';
    }
  }









