const res=document.querySelector('#result');

// function countDown(){

//     let current=Date.now();
//     let olyampic=new Date(2028,6,14).getTime();
//     let diff=olyampic-current;
//     let day=Math.floor(diff/(1000*60*60*24));
//     diff=diff%(1000*60*60*24);

//     let hour=Math.floor(diff/(1000*60*60));
//     diff=diff%(1000*60*60);

//     let minu=Math.floor(diff/(1000*60));
//     diff=diff%(1000*60);

//     let sec=Math.floor(diff/(1000));
//     diff=diff%(1000);

//     res.textContent=`${day} Days ${hour} Hours ${minu} Minutes ${sec} Seconds`;

// }

setInterval(()=>{
    let current=Date.now();
    let olyampic=new Date(2028,6,14).getTime();
    let diff=olyampic-current;
    let day=Math.floor(diff/(1000*60*60*24));
    diff=diff%(1000*60*60*24);

    let hour=Math.floor(diff/(1000*60*60));
    diff=diff%(1000*60*60);

    let minu=Math.floor(diff/(1000*60));
    diff=diff%(1000*60);

    let sec=Math.floor(diff/(1000));
    diff=diff%(1000);

    res.textContent=`${day} Days ${hour} Hours ${minu} Minutes ${sec} Seconds`;
}
,1000);


