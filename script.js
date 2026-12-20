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
const loanPlans={
 plan1:{name:'Plan 1',threshold:26900,rate:0.09},
 plan2:{name:'Plan 2',threshold:29385,rate:0.09},
 plan4:{name:'Plan 4',threshold:33795,rate:0.09},
 plan5:{name:'Plan 5',threshold:25000,rate:0.09},
 postgraduate:{name:'Postgraduate Loan (Plan 3)',threshold:21000,rate:0.06}
};
document.getElementById('loan-button').addEventListener('click',()=>{
 const salaryField=document.getElementById('annual-salary');
 const salary=Number(salaryField.value);
 const plan=loanPlans[document.getElementById('loan-plan').value];
 const out=document.getElementById('loan-result');
 if(!salaryField.value||!Number.isFinite(salary)||salary<0){
  out.textContent='Enter a valid annual salary before tax.';
  return;
 }
 const yearlyRepayment=Math.max(0,(salary-plan.threshold)*plan.rate);
 const monthlyRepayment=yearlyRepayment/12;
 if(yearlyRepayment===0){
  out.textContent='Based on the '+plan.name+' threshold of '+money(plan.threshold)+' a year, your estimated repayment is £0. Your salary is not above the threshold.';
  return;
 }
 out.textContent='Estimated '+plan.name+' repayment: '+money(monthlyRepayment)+' per month (about '+money(yearlyRepayment)+' per year). This is  '+(plan.rate*100)+'% of the part of your salary above '+money(plan.threshold)+' a year.';
});
document.getElementById('year').textContent=new Date().getFullYear();