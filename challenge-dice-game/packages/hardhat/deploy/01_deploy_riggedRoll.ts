import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    // Uncomment to deploy RiggedRoll contract
    const riggedRoll = await env.deploy(
      "RiggedRoll",
      {
        account: env.namedAccounts.deployer,
        artifact: artifacts.RiggedRoll,
        args: [diceGameAddress],
      },
      { strictBytecodeMatch: true },
    );

    // Please replace the text "Your Address" with your own address.
    try {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: ["0x31a5699e9DC5A89F89e15e21D98FCc81d69A24e4"],
        account: env.namedAccounts.deployer,
      });
    } catch (err) {
      console.log(err);
    }
  },
  { tags: ["RiggedRoll"] },
);
