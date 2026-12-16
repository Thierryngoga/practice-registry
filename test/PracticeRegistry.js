const assert = require("node:assert/strict");
const { ethers } = require("hardhat");

describe("PracticeRegistry", function () {
  let registry, issuer, other, record;
  beforeEach(async function () {
    [issuer, other] = await ethers.getSigners();
    registry = await ethers.deployContract("PracticeRegistry");
    await registry.waitForDeployment();
    record = ethers.id("Demo certificate record 001");
  });

  it("starts with an unregistered record", async function () {
    assert.equal(await registry.issuerOf(record), ethers.ZeroAddress);
  });

  it("registers a hash and records its issuer", async function () {
    const receipt = await (await registry.register(record)).wait();
    assert.equal(receipt.status, 1);
    assert.equal(await registry.issuerOf(record), issuer.address);
  });

  it("emits the Registered event with the correct values", async function () {
    const receipt = await (await registry.register(record)).wait();
    const event = receipt.logs.map(log => registry.interface.parseLog(log))
      .find(log => log && log.name === "Registered");
    assert.equal(event.args.recordHash, record);
    assert.equal(event.args.issuer, issuer.address);
  });

  it("rejects duplicate registration by another account", async function () {
    await (await registry.register(record)).wait();
    await assert.rejects(registry.connect(other).register(record), /Already registered/);
    assert.equal(await registry.issuerOf(record), issuer.address);
  });

  it("rejects the zero hash", async function () {
    await assert.rejects(registry.register(ethers.ZeroHash), /Empty hash/);
  });

  it("supports independent hashes from different accounts", async function () {
    const second = ethers.id("Demo certificate record 002");
    await (await registry.register(record)).wait();
    await (await registry.connect(other).register(second)).wait();
    assert.equal(await registry.issuerOf(second), other.address);
  });
});
