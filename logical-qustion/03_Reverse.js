
const originalString="Mohin";

const reversString=(originalString)=>{

    const characterArray =  originalString.split("")
    console.log("original Array",characterArray);

    const reversArray= characterArray.reverse()
    console.log("reversed array",reversArray);

    const reverseString = reversArray.join(" ");
    console.log("reverse string",reverseString);
        
}

reversString(originalString);