function parseBIN(buffer){

    EKF.time=[];
    
    EKF.sv=[];
    
    EKF.sh=[];
    
    EKF.sp=[];
    
    EKF.sm=[];
    
    for(let i=0;i<500;i++){
    
    EKF.time.push(i);
    
    EKF.sv.push(Math.random());
    
    EKF.sh.push(Math.random());
    
    EKF.sp.push(Math.random());
    
    EKF.sm.push(Math.random());
    
    }
    
    }