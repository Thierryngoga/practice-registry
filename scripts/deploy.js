const { ethers } = require("hardhat");
async function main() {
  const registry = await ethers.deployContract("PracticeRegistry");
  await registry.waitForDeployment();
  console.log("PracticeRegistry:", await registry.getAddress());
}
main().catch(err => { console.error(err); process.exitCode = 1; });
