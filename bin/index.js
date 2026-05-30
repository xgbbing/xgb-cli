#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const figlet = require('figlet');
const { version } = require('../package.json');
const { initProject } = require('../src/commands/init');

console.log(
  chalk.cyan(
    figlet.textSync('XGB CLI', { horizontalLayout: 'full' })
  )
);

program
  .name('xgb-cli')
  .description('前端脚手架CLI工具')
  .version(version, '-v, --version', '查看版本号');

// Init command
program
  .command('init [project-name]')
  .description('初始化一个新项目')
  .option('-t, --template <template>', '指定模板')
  .action((projectName, options) => {
    initProject(projectName, options);
  });

program.parse(process.argv);