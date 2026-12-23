
const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(/\s+/);

let T = Number(input[0]);
let result = [];

for (let i = 1; i <= T; i++) {
    let password = input[i];

    let upper = false;
    let lower = false;
    let digit = false;
    let special = false;

    for (let j = 0; j < password.length; j++) {
        let ch = password[j];

        if (ch >= "A" && ch <= "Z") {
            upper = true;
        } else if (ch >= "a" && ch <= "z") {
            lower = true;
        } else if (ch >= "0" && ch <= "9") {
            digit = true;
        } else if ("!@#$%^&*".includes(ch)) {
            special = true;
        }
    }

    if (password.length >= 8 && upper && lower && digit && special) {
        result.push("YES");
    } else {
        result.push("NO");
    }
}

console.log(result.join("\n"));
