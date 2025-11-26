# WEBSITE_SPEC.md - ForumGate (Confidential Forum Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

ForumGate is a forum platform with encrypted posts and private moderation. Forum discussions remain encrypted until decrypted by authorized users.

## Website Structure

### Home Page (/)

**Header:**
- Logo "ForumGate" (click → home)
- Navigation:
  - "Topics" (click → /topics)
  - "Create Topic" (click → /create-topic)
  - "My Posts" (click → /my-posts)
  - "Moderation" (click → /moderation) - Moderator only
- "Connect Wallet" button

**Hero:**
- Title: "Private Forum Platform"
- Subtitle: "Discuss with encrypted posts and private moderation"
- Button "Browse Topics" (click → /topics)

**Features:**
- "Encrypted Posts" - posts stay private
- "Private Moderation" - moderation without seeing content
- "Selective Decryption" - decrypt only authorized posts
- "Forum Privacy" - discussions remain confidential

### Page "Topics" (/topics)

**Topic List:**
- Cards for each topic:
  - Topic Title
  - Author (encrypted, shown as "***")
  - Preview (encrypted, shown as "***")
  - Replies Count
  - Last Activity
  - Category
  - Button "View Topic"
  - Button "Reply"

**Filters:**
- By Category
- By Date
- By Popularity
- Search bar

### Page "Create Topic" (/create-topic)

**Form:**
- Field "Title" (text)
- Field "Content" (textarea, will be encrypted)
- Field "Category" (dropdown)
- Field "Tags" (tags input)
- Button "Encrypt & Post"
  - On click: encrypts content and posts
  - Shows "Topic created successfully"
  - Redirects to /topics

### Page "Topic Details" (/topic/[topicId])

**Topic View:**
- Title
- Original Post (encrypted, shown as "***", button "Decrypt")
- Replies list (all encrypted)
- Reply form:
  - Field "Reply Content" (textarea, will be encrypted)
  - Button "Encrypt & Reply"
- Button "Decrypt All" - decrypt all posts (requires confirmation)

### Page "My Posts" (/my-posts)

**Tabs:**
- "My Topics" (topics you created)
- "My Replies" (replies you posted)

**Tab "My Topics":**
- List of your topics
- View count (encrypted)
- Replies count
- Button "Edit Topic"
- Button "Decrypt Topic"

**Tab "My Replies":**
- List of your replies
- All encrypted (shown as "***")
- Button "Decrypt Reply"

### Page "Moderation" (/moderation) - Moderator Only

**Moderation Queue:**
- List of reported posts
- Post preview (encrypted, shown as "***")
- Report reason
- Button "Approve" - approve post
- Button "Remove" - remove post (requires confirmation)
- Button "Decrypt Post" - decrypt for moderation (requires authorization)

## Common UI Elements

### Modals

**Modal "Post Details":**
- Full post content
- Encrypted content shown as "***"
- Button "Decrypt Post"
- Button "Reply"
- Button "Report"
- Button "Close"

**Modal "Decrypt Post":**
- Warning: "Decrypting will reveal post content. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Topic created successfully" (green)
- "Reply posted successfully" (green)
- "Post decrypted" (info)
- "Post removed" (warning)

### Loading

- "Encrypting post..."
- "Posting..."
- "Decrypting post..."
- "Moderating..."

## Navigation

- `/` - Home
- `/topics` - Browse topics
- `/create-topic` - Create topic
- `/topic/[id]` - Topic details
- `/my-posts` - My posts
- `/moderation` - Moderation (Moderator)

## Design

- Forum/discussion theme
- Clean, readable design
- Encrypted content as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for post encryption
- Display encrypted content as "***"
- Moderation system
- Decryption on user request
- Search functionality (encrypted search)

