function mean(arr){

    if(arr.length==0)
    return 0;
    
    return arr.reduce((a,b)=>a+b,0)/arr.length;
    
    }
    
    function max(arr){
    
    if(arr.length==0)
    return 0;
    
    return Math.max(...arr);
    
    }
    
    function createStatistics(){
    
    document.getElementById("stats").innerHTML=`
    
    <table>
    
    <tr>
    
    <th>Field</th>
    
    <th>Mean</th>
    
    <th>Maximum</th>
    
    </tr>
    
    <tr>
    
    <td>SV</td>
    
    <td>${mean(EKF.sv).toFixed(3)}</td>
    
    <td>${max(EKF.sv).toFixed(3)}</td>
    
    </tr>
    
    <tr>
    
    <td>SH</td>
    
    <td>${mean(EKF.sh).toFixed(3)}</td>
    
    <td>${max(EKF.sh).toFixed(3)}</td>
    
    </tr>
    
    <tr>
    
    <td>SP</td>
    
    <td>${mean(EKF.sp).toFixed(3)}</td>
    
    <td>${max(EKF.sp).toFixed(3)}</td>
    
    </tr>
    
    <tr>
    
    <td>SM</td>
    
    <td>${mean(EKF.sm).toFixed(3)}</td>
    
    <td>${max(EKF.sm).toFixed(3)}</td>
    
    </tr>
    
    </table>
    
    `;
    
    }