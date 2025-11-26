# ConfidentialForum

Forum platform with encrypted discussions. Topics discussed without revealing full content.

## Description

ConfidentialForum enables forum discussions where posts remain encrypted while allowing participation.

## Features

- Encrypted topic creation
- Private post submissions
- Confidential discussions
- Encrypted moderation
- Private reputation system
- Public decryption for members

## Setup

```bash
npm install
npm run compile
npm run deploy
```

## Structure

```
ConfidentialForum/
├── forum/
│   ├── ForumPlatform.sol
│   ├── TopicManager.sol
│   └── ModerationSystem.sol
├── deploy/
├── test/
└── app/
```

## Contracts

- **ForumPlatform** - Main forum platform
- **TopicManager** - Encrypted topic management
- **ModerationSystem** - Private moderation

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


