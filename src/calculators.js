// Five general educational formulas adapted from the CA Edu Co. V3 offline tutor.
// Structured inputs, no natural language inference, statutory rates or external content.
const definitions=Object.freeze({
  'simple-interest':{arity:3,formula:'P × r × t / 100',unit:'currency',compute:([p,r,t])=>p*r*t/100},
  'compound-amount':{arity:3,formula:'P × (1 + r/100)^t',unit:'currency',compute:([p,r,t])=>{if(t>100)throw new RangeError('Maximum 100 years');return p*(1+r/100)**t;}},
  'straight-line-depreciation':{arity:3,formula:'(cost − residual) / life',unit:'currency per year',compute:([cost,residual,life])=>{if(cost<residual||life<=0)throw new RangeError('Invalid residual or life');return (cost-residual)/life;}},
  'break-even-units':{arity:2,formula:'fixed cost / contribution per unit',unit:'units',compute:([fixed,contribution])=>{if(contribution<=0)throw new RangeError('Contribution must be positive');return fixed/contribution;}},
  'current-ratio':{arity:2,formula:'current assets / current liabilities',unit:'ratio',compute:([assets,liabilities])=>{if(liabilities<=0)throw new RangeError('Liabilities must be positive');return assets/liabilities;}}
});
export function calculatorNames(){return Object.keys(definitions);}
export function calculateAcademic(name,inputs){
  if(typeof name!=='string'||!Object.hasOwn(definitions,name))throw new RangeError('Unknown calculator');
  const d=definitions[name];
  if(!Array.isArray(inputs)||inputs.length!==d.arity||Array.from(inputs).some(n=>typeof n!=='number'||!Number.isFinite(n)||n<0||n>1e12))throw new RangeError('Invalid numeric inputs');
  const value=d.compute(inputs);
  if(!Number.isFinite(value))throw new RangeError('Result outside numeric range');
  if(name==='break-even-units'&&!Number.isSafeInteger(Math.ceil(value)))throw new RangeError('Whole-unit result outside safe integer range');
  return {name,formula:d.formula,unit:d.unit,value,...(name==='break-even-units'?{wholeUnits:Math.ceil(value)}:{})};
}
