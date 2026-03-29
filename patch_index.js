const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Remove meta keywords
html = html.replace(/<meta name="keywords"[^>]*>\n?/g, '');

// Update alternateName
const jsonLdRegex = /(?<="alternateName": \[)([\s\S]*?)(?=\])/;
const newAlternateName = `
            "Abedaraheem Alagha",
            "Abdul Rahim Alagha",
            "Abdulrahim Alagha",
            "Abdul Raheem Alagha",
            "Abdulraheem Alagha",
            "Abdel Rahim Alagha",
            "Abdelrahim Alagha",
            "Abdur Rahim Alagha",
            "Abdurrahim Alagha",
            "Abd al-Rahim Alagha",
            "Abd Al Rahim Alagha",
            "عبد الرحيم"
          `;

html = html.replace(jsonLdRegex, newAlternateName);

fs.writeFileSync('index.html', html);
console.log("Patched index.html");
