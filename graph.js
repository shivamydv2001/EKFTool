function drawGraph(){

    Plotly.newPlot("graph",[
    
    {
    
    x:EKF.time,
    
    y:EKF.sv,
    
    name:"SV",
    
    type:"scatter"
    
    },
    
    {
    
    x:EKF.time,
    
    y:EKF.sh,
    
    name:"SH"
    
    },
    
    {
    
    x:EKF.time,
    
    y:EKF.sp,
    
    name:"SP"
    
    },
    
    {
    
    x:EKF.time,
    
    y:EKF.sm,
    
    name:"SM"
    
    }
    
    ],
    
    {
    
    title:"EKF4 Innovation Graph",
    
    xaxis:{title:"Time (s)"},
    
    yaxis:{title:"Innovation"}
    
    });
    
    }