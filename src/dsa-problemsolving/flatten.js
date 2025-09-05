// Write a function, that takes in below these two inputs
const TemplateObject = {
    a: 5,
    b: "Hello",
    c: { d: [{ userName: "${user.name} Doe" }] },
  };
  const Context = { user: { name: "John" } };
  
//   const Output= { a:5, b:'Hello', c:{ d:[ { userName: "John Doe" }]} }

  function updateVariableInString(obj, context){
    let output;

    if(obj.constructor.name === 'Object'){
        output = {};
        for(let key in obj){
            const a = updateVariableInString(obj[key], context);
            output[key] = a;
        }

    } else if(obj.constructor.name === 'Array'){
        output = [];
        for(let i=0;i<obj.length; i++){
            const a = updateVariableInString(obj[i], context);
            output.push(a);
        }
    } else if(obj.constructor.name === 'String') {
    // base case and mange the string case.
    let updatedString = '';
    if(obj.includes('${')){
        obj.split('}').forEach((word)=>{
            if(word.includes('${')){
                let localContext = context;
                word.replace('${', '').split('.').forEach((w)=>{
                    localContext = localContext[w];
                })
                updatedString += localContext;
            } else {
                updatedString += word;
            }
        });
    } else {
        updatedString = obj;
    }
    output = updatedString;
    } else {
        //base case
        output = obj;
    }

    // console.log(" output *", output);
    return output;
  }



  console.log(" updateVariableInString ", updateVariableInString(TemplateObject, Context));