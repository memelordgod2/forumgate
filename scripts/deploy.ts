import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy ForumPlatform
  console.log("\nDeploying ForumPlatform...");
  const ForumPlatform = await ethers.getContractFactory("ForumPlatform");
  const forumPlatform = await ForumPlatform.deploy();
  await forumPlatform.waitForDeployment();
  const forumPlatformAddress = await forumPlatform.getAddress();
  console.log("ForumPlatform deployed to:", forumPlatformAddress);

  // Deploy PostManager
  console.log("\nDeploying PostManager...");
  const PostManager = await ethers.getContractFactory("PostManager");
  const postManager = await PostManager.deploy();
  await postManager.waitForDeployment();
  const postManagerAddress = await postManager.getAddress();
  console.log("PostManager deployed to:", postManagerAddress);

  // Deploy ModerationSystem
  console.log("\nDeploying ModerationSystem...");
  const ModerationSystem = await ethers.getContractFactory("ModerationSystem");
  const moderationSystem = await ModerationSystem.deploy();
  await moderationSystem.waitForDeployment();
  const moderationSystemAddress = await moderationSystem.getAddress();
  console.log("ModerationSystem deployed to:", moderationSystemAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("FORUM_PLATFORM:", forumPlatformAddress);
  console.log("POST_MANAGER:", postManagerAddress);
  console.log("MODERATION_SYSTEM:", moderationSystemAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`FORUM_PLATFORM_ADDRESS=${forumPlatformAddress}`);
  console.log(`POST_MANAGER_ADDRESS=${postManagerAddress}`);
  console.log(`MODERATION_SYSTEM_ADDRESS=${moderationSystemAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });