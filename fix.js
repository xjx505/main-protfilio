import fs from 'fs';
const file = 'components/ui/ArduinoBoard.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/class=/g, 'className=');
fs.writeFileSync(file, content);
console.log('Done');
