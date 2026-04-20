let range = prompt('Print number from-to', 'Example 5-20');

if( range.includes('-') 
    && range.split('-').length === 2 
    && Number.isFinite(+range.split('-')[0]) 
    && Number.isFinite(+range.split('-')[1])  ) {
    let num1 = range.split('-')[0];
    let num2 = range.split('-')[1];
    for(let i = Math.min(num1, num2); i <= Math.max(num1, num2); i++){
        console.log(i);
    } 
}