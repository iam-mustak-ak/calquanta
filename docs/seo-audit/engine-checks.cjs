// Read-only probes of real TypeScript engine modules, transpiled in memory.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
require.extensions['.ts'] = (mod, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
  }, fileName: filename }).outputText;
  mod._compile(compiled, filename);
};
const engine = (pkg, name) => require(path.join(root, 'packages', pkg, 'src', name + '.ts'));
const checks = [];
function check(name, run, expected) {
  try {
    const actual = run();
    checks.push({ name, passed: JSON.stringify(actual) === JSON.stringify(expected), actual, expected });
  } catch(e) { checks.push({ name, passed: false, error: String(e), expected }); }
}
const mortgage = engine('financial-engines', 'mortgage-calculator');
const simpleLoan = engine('financial-engines', 'amortization-calculator');
const compound = engine('financial-engines', 'compound-interest-calculator');
const ip = engine('computing-engines', 'ip-subnet');
const binary = engine('computing-engines', 'binary');
const age = engine('date-time-engines', 'age');
const date = engine('date-time-engines', 'date');
const bmi = engine('health-fitness-engines', 'bmi');
const speed = engine('physics-engines', 'speed');
const temperature = engine('physics-engines', 'temperature');
check('Zero-interest mortgage payment', () => mortgage.calculateMortgage({ loanAmount:12000, interestRate:0, loanTermYears:1, startDate:new Date(2026,0,15) }).monthlyPrincipalAndInterest, 1000);
check('Mortgage monthly dates clamp January 31 into February', () => {
  const r = mortgage.calculateMortgage({loanAmount:12000,interestRate:0,loanTermYears:1,startDate:new Date(2026,0,31)});
  return r.amortizationSchedule.slice(0,2).map(p=>[p.paymentDate.getFullYear(),p.paymentDate.getMonth()+1,p.paymentDate.getDate()]);
}, [[2026,2,28],[2026,3,31]]);
check('Simple-loan monthly dates clamp January 31 into February', () => {
  const r = simpleLoan.calculateSimpleLoan({loanAmount:12000,interestRate:0,loanTermYears:1,startDate:new Date(2026,0,31)});
  return r.amortizationSchedule.slice(0,2).map(p=>[p.paymentDate.getFullYear(),p.paymentDate.getMonth()+1,p.paymentDate.getDate()]);
}, [[2026,2,28],[2026,3,31]]);
check('Annual compounding honors public engine input', () => compound.calculateCompoundInterest({initialDeposit:1000,monthlyContribution:0,interestRate:12,years:1,compoundingFrequency:'annually'}).totalAmount, 1120);
check('Standard IPv4 subnet', () => ip.calculateSubnet('192.168.1.12',24).networkAddress,'192.168.1.0');
check('IPv4 fractional CIDR rejected', () => ip.isValidCidr(24.5), false);
check('IPv6 fractional CIDR rejected', () => ip.isValidCidrV6(64.5), false);
check('IPv4-mapped IPv6 preserves embedded IPv4', () => ip.calculateSubnet('::ffff:192.0.2.1',128)?.networkAddress,'0:0:0:0:0:ffff:c000:201');
check('ASCII binary round trip', () => binary.binaryToText(binary.textToBinary('Hello')),'Hello');
check('Unicode binary round trip', () => binary.binaryToText(binary.textToBinary('\u{1F600}')),'\u{1F600}');
check('Age on ordinary birthday', () => age.calculateAge(new Date(2000,4,10),new Date(2026,4,10)).years,26);
check('Calendar month addition clamps end of month', () => date.shiftDate(new Date(2026,0,31),{years:0,months:1,weeks:0,days:0},'add').getDate(),28);
check('Metric BMI arithmetic', () => bmi.calculateBMI({weight:80,height:200,unit:'metric'}).bmi,20);
check('Speed unit arithmetic', () => speed.calculateSpeed(100,'km',2,'hours')['km/h'],50);
check('Temperature arithmetic', () => temperature.convertTemperature(0,'celsius').fahrenheit,32);
const result = { checkedAt:new Date().toISOString(), passed:checks.filter(c=>c.passed).length, failed:checks.filter(c=>!c.passed).length, checks };
fs.writeFileSync(path.join(__dirname, 'engine-checks.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
// Findings are expected during an audit; the results file records each failure.
