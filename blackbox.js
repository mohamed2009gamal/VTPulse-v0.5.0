#!/usr/bin/env node

/**
 * BLACKBOX.js - High-performance project cleanup for uploads
 * Removes node_modules, .venv, builds, caches, temp files
 * Preserves source code, configs, docs
 * Auto-zips to portfolio.zip (Windows PowerShell)
 * 
 * Usage: node blackbox.js [path]  (. for current dir)
 */

const fs = require('fs').promises;
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execAsync = util.promisify(exec);

const DELETE_DIRS = [
    'node_modules',
    '.venv',
    '.env',
    'dist',
    'build',
    '.next',
    '.cache',
    '__pycache__',
    '.git',
    'coverage',
    '.nyc_output'
];

const DELETE_PATTERNS = [
    '*.log',
    '*.tmp',
    '*.temp',
    '.DS_Store',
    'Thumbs.db',
    '*.swp',
    '*.swo'
];

async function isDirectory(dir) {
    try {
        return (await fs.stat(dir)).isDirectory();
    } catch {
        return false;
    }
}

async function deleteDir(dir) {
    try {
        await fs.rm(dir, { recursive: true, force: true });
        console.log(`🗑️  Deleted: ${dir}`);
    } catch (err) {
        console.log(`⚠️  Skip ${dir}: ${err.message}`);
    }
}

async function deleteFiles(dir, pattern) {
    try {
        const files = await fs.readdir(dir, { withFileTypes: true });
        await Promise.all(
            files
                .filter(f => f.isFile() && f.name.match(new RegExp(pattern.replace('*', '.*'))))
                .map(f => {
                    const filePath = path.join(dir, f.name);
                    return fs.unlink(filePath).then(() => console.log(`🗑️  Deleted: ${filePath}`));
                })
        );
    } catch (err) {
        // Skip if no access
    }
}

async function cleanupDir(rootDir) {
    console.log(`🚀 BLACKBOX.js starting cleanup of: ${rootDir}`);
    
    const tasks = [];
    
    // Delete common directories recursively
    const walker = async (currentDir) => {
        try {
            const entries = await fs.readdir(currentDir, { withFileTypes: true });
            for (const entry of entries) {
                const fullPath = path.join(currentDir, entry.name);
                if (entry.isDirectory()) {
                    if (DELETE_DIRS.includes(entry.name)) {
                        tasks.push(deleteDir(fullPath));
                    } else {
                        await walker(fullPath); // Recurse
                    }
                }
            }
        } catch (err) {
            // Skip unreadable dirs
        }
    };
    
    await walker(rootDir);
    
    // Delete pattern files (parallel at root level for speed)
    for (const pattern of DELETE_PATTERNS) {
        tasks.push(deleteFiles(rootDir, pattern));
    }
    
    console.log(`\n⚡ Executing ${tasks.length} cleanup tasks in parallel...`);
    await Promise.all(tasks);
    
    console.log(`\n✅ Cleanup complete!`);
}

async function createZip(rootDir) {
    const zipPath = path.join(rootDir, 'portfolio.zip');
    console.log(`\n📦 Creating portfolio.zip...`);
    
    try {
        // Windows PowerShell Compress-Archive (7zip-like, built-in)
        const cmd = `Compress-Archive -Path "${rootDir}\\*" -DestinationPath "${zipPath}" -Force`;
        await execAsync(cmd, { cwd: rootDir, shell: 'powershell.exe' });
        console.log(`✅ Created: ${zipPath}`);
        console.log(`\n🎉 Ready to upload portfolio.zip! 🚀`);
    } catch (err) {
        console.log(`⚠️  Zip failed (manual zip needed): ${err.message}`);
        console.log(`\nℹ️  Manual: Right-click cleaned folder → Send to → Compressed (zipped) folder`);
    }
}

async function main() {
    const rootDir = process.argv[2] || '.';
    const absRoot = path.resolve(rootDir);
    
    console.log('='.repeat(60));
    console.log('🧹 BLACKBOX.js v1.0 - Portfolio Cleanup');
    console.log('='.repeat(60));
    
    if (!(await isDirectory(absRoot))) {
        console.error('❌ Invalid directory:', absRoot);
        process.exit(1);
    }
    
    await cleanupDir(absRoot);
    await createZip(absRoot);
}

main().catch(err => {
    console.error('💥 Error:', err.message);
    process.exit(1);
});

