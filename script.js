document.getElementById("processBtn").onclick=function(){

    const file=document.getElementById("binFile").files[0];
    
    if(!file){
    
    alert("Select BIN file");
    
    return;
    
    }
    
    const reader=new FileReader();
    
    reader.onload=function(e){
    
    const buffer=e.target.result;
    
    parseBIN(buffer);
    
    createStatistics();
    
    drawGraph();
    
    }
    
    reader.readAsArrayBuffer(file);
    
    }