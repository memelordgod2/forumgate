// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract ForumPlatform is ZamaEthereumConfig {
    struct Topic {
        address creator;
        string title;
        bytes32 descriptionHash;
        uint256 createdAt;
        bool locked;
    }

    struct Post {
        address author;
        uint256 topicId;
        bytes32 contentHash;
        uint256 timestamp;
    }

    mapping(uint256 => Topic) public topics;
    mapping(uint256 => Post[]) public topicPosts;
    uint256 public topicCounter;

    event TopicCreated(uint256 indexed topicId, address indexed creator);
    event PostAdded(uint256 indexed topicId, address indexed author);
    event TopicLocked(uint256 indexed topicId);

    function createTopic(
        string memory title,
        bytes32 encryptedDescription
    ) external returns (uint256 topicId) {
        topicId = topicCounter++;
        topics[topicId] = Topic({
            creator: msg.sender,
            title: title,
            descriptionHash: encryptedDescription,
            createdAt: block.timestamp,
            locked: false
        });
        emit TopicCreated(topicId, msg.sender);
    }

    function addPost(
        uint256 topicId,
        bytes32 encryptedContent
    ) external {
        Topic storage topic = topics[topicId];
        require(!topic.locked, "Topic locked");
        
        topicPosts[topicId].push(Post({
            author: msg.sender,
            topicId: topicId,
            contentHash: encryptedContent,
            timestamp: block.timestamp
        }));
        
        emit PostAdded(topicId, msg.sender);
    }
}


