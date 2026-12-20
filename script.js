const money = value => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(value);
document.getElementById('budget-button').addEventListener('click',()=>{
 const incomeField=document.getElementById('income'), spendingField=document.getElementById('spending'), income=Number(incomeField.value), spending=Number(spendingField.value), out=document.getElementById('budget-result');
 if(!incomeField.value||!spendingField.value||income<0||spending<0){out.textContent='Enter valid amounts for both fields.';return;}
 const remaining=income-spending;
 out.textContent=remaining>=0?'You have '+money(remaining)+' left this month. Consider assigning some of it to savings or upcoming costs.':'Your spending is '+money(Math.abs(remaining))+' higher than your income. Review flexible costs and check which changes are realistic.';
});
document.getElementById('saving-button').addEventListener('click',()=>{
 const monthlyField=document.getElementById('monthly-saving'), monthsField=document.getElementById('months'), monthly=Number(monthlyField.value), months=Number(monthsField.value), out=document.getElementById('saving-result');
 if(!monthlyField.value||!monthsField.value||monthly<0||months<1||!Number.isInteger(months)){out.textContent='Enter a valid monthly amount and a whole number of months.';return;}
 out.textContent='If you save '+money(monthly)+' each month for '+months+' months, you would put aside '+money(monthly*months)+'. This estimate excludes interest and fees.';
});
document.getElementById('year').textContent=new Date().getFullYear();