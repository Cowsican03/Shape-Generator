const circle=document.getElementById("Circle");
    const square= document.getElementById("Square");
    const rectangle=document.getElementById("Rectangle");

    const num=document.getElementById("three1");

    let ans=document.getElementById("answer");
    function shape() {
      // ans.innerHTML ="";
      let num1=Number(num.value);

      if (square.checked) {
        console.log("wfs");
        for(let i=0;i<num1;i++){
        const node = document.createElement("node");
        node.className = "squa";
        answer.appendChild(node);
    }
  }
     else if(circle.checked){
      for(let i=0;i<num1;i++){
        const node=document.createElement("node");
        node.className="circ";
        answer.appendChild(node);
    }
  }
     else if(rectangle.checked){
      for(let i=0;i<num1;i++){
        const node=document.createElement("node");
        node.className="rect";
        answer.appendChild(node);
    }
  }
}