/**
 * Hello TypeScript - Coverity Test Project
 * Contains intentional security defects for testing
 */

import { exec } from 'child_process';
import * as fs from 'fs';

// Hardcoded credentials - SIGMA.hardcoded_secret
const API_KEY = "sk-1234567890abcdef";
const DB_PASSWORD = "SuperSecret123!";

// SQL Injection vulnerability
function getUserByName(username: string): string {
    // Unsafe string concatenation in SQL query
    const query = `SELECT * FROM users WHERE username = '${username}'`;
    console.log("Executing query:", query);
    return query;
}

// Command Injection vulnerability
function runCommand(userInput: string): void {
    // Unsafe command execution
    exec("echo " + userInput, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return;
        }
        console.log(stdout);
    });
}

// Path Traversal vulnerability
function readFile(filename: string): string | null {
    // Unsafe file path construction
    const filepath = "/data/files/" + filename;
    try {
        return fs.readFileSync(filepath, 'utf8');
    } catch (e) {
        return null;
    }
}

// Unsafe eval usage
function processData(jsonString: string): any {
    // Unsafe eval
    return eval('(' + jsonString + ')');
}

// Type confusion / null pointer
function processUser(user: { name: string; email?: string }): string {
    // Potential null pointer dereference
    return user.email!.toUpperCase();
}

// Prototype pollution vulnerability
function merge(target: any, source: any): any {
    for (const key in source) {
        if (typeof source[key] === 'object') {
            target[key] = merge(target[key] || {}, source[key]);
        } else {
            target[key] = source[key];
        }
    }
    return target;
}

// Main function
function main(): void {
    console.log("Hello TypeScript with Coverity!");

    // Test SQL injection
    const user = getUserByName("admin' OR '1'='1");
    console.log(user);

    // Test command injection
    runCommand("hello; cat /etc/passwd");

    // Test path traversal
    const content = readFile("../../../etc/passwd");
    console.log(content);

    // Test eval
    const data = processData('{"key": "value"}');
    console.log(data);

    // Test null pointer
    const result = processUser({ name: "John" });
    console.log(result);
}

main();
