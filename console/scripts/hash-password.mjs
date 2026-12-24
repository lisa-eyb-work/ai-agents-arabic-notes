/**
 * بيطلع بصمة SHA-256 لكلمة سر الأدمن، عشان تحطها في ADMIN_PASSWORD_HASH
 * بدل ما تحط كلمة السر نفسها في متغيرات البيئة.
 *
 * الاستخدام:
 *   npm run hash
 *   (بيسألك كلمة السر من غير ما تظهر على الشاشة، وبيطبع البصمة)
 */
import { createHash } from 'node:crypto';
import { createInterface } from 'node:readline';

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });

// إخفاء الحروف اللي بتتكتب (زي حقول الباسورد)
const originalWrite = rl._writeToOutput.bind(rl);
let muted = false;
rl._writeToOutput = (str) => {
  if (!muted) originalWrite(str);
};

rl.question('كلمة سر الأدمن (مش هتظهر): ', (password) => {
  muted = true;
  rl.close();
  const hash = createHash('sha256').update(password, 'utf8').digest('hex');
  console.log('\nADMIN_PASSWORD_HASH=' + hash);
  console.log('\nحُط السطر ده في متغيرات بيئة Cloudflare (كـSecret) أو في .dev.vars محليًا.');
});
