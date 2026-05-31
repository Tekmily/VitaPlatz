# Security Specification and Threat Model: VitaPlatz

This document defines the Attribute-Based Access Control (ABAC) invariants, threat vectors, and verification payloads for the VitaPlatz Firebase security posture.

## 1. Data Invariants & Access Matrix

| Collection | Create Rule | Read (Get) Rule | List Rule | Update Rule | Delete Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`/users/{userId}`** | Authenticated User matches `userId` & payload has exact schema fields. | Accessible to any signed-in verified user. | Accessible to any signed-in verified user. | Only the profile owner (`request.auth.uid == userId`) can update non-RBAC fields. | **DENIED** (Immortal record). |
| **`/posts/{postId}`** | Owner UID matches `request.auth.uid` with valid timestamps. | Accessible to any signed-in verified user. | Accessible to any signed-in verified user. | Edit content with owner check OR Like increment action using strict state validations. | Only the post owner can delete. |
| **`/courts/{courtId}`** | **DENIED** (System/Admin configured only). | Accessible to any signed-in user. | Accessible to any signed-in user. | **DENIED** (Admin only). | **DENIED** (Admin only). |
| **`/bookings/{bookingId}`** | Authenticated User matches `userId` & pricePaid/timeSlot verified. | Owner of the booking only. | List results filtered to owner (`resource.data.userId == request.auth.uid`). | **DENIED** or Admin Only. | Only the booking owner. |
| **`/matches/{matchId}`** | Authenticated User is `challengerId` & status is `pending`. | Participants only (`request.auth.uid == resource.data.challengerId || request.auth.uid == resource.data.opponentId`). | List contains participant UID check. | Active/Accept state transitions only. | **DENIED** (Must be cancelled/resolved through states). |
| **`/chats/{chatId}`** | Signed-in participant is involved in the list. | Chat participants list contains `request.auth.uid`. | Chat participants list contains `request.auth.uid`. | Participants list update restrict (cannot add self silently). | **DENIED**. |
| **`/chats/{chatId}/messages/{messageId}`** | Sender ID matches `request.auth.uid` & sender is a verified participant of the parent chat. | Parent chat participant only. | Parent chat participant only. | **DENIED** (Immutable chat timeline). | **DENIED** (Immutable). |

---

## 2. The "Dirty Dozen" Payloads

These payloads represent malicious operations that MUST be intercepted and blocked by the rules engine with a `PERMISSION_DENIED` status.

### #1 User Profile Identity Spoofing (Impersonation)
*   **Target Path:** `/users/malicious_user`
*   **Operation:** `CREATE`
*   **Payload:** `{ "uid": "victim_uid", "name": "Fake Person", "email": "victim@vitaplatz.com", "branch": "Boxing", "level": "Elite", "sportRole": "Welterweight", "createdAt": "2026-05-21T21:35:00Z" }`
*   **Context:** Malicious user `malicious_user` attempts to register a profile document with an embedded `uid` showing `victim_uid` to bypass identity checks.
*   **Result:** `PERMISSION_DENIED` (Document ID must match `request.auth.uid` and the payload `uid` field must exactly match `request.auth.uid`).

### #2 Privilege Escalation (Self-Appointed Role / Admin status)
*   **Target Path:** `/users/user_123`
*   **Operation:** `UDPATE`
*   **Payload:** `{ "uid": "user_123", "name": "Attacker", "email": "attacker@v.com", "branch": "Boxing", "level": "Elite", "sportRole": "Heavyweight", "createdAt": "2026-05-21T21:35:00Z", "role": "admin", "isAdmin": true }`
*   **Context:** Registed athlete tries to update their own document to inject a custom `isAdmin` flag.
*   **Result:** `PERMISSION_DENIED` (Strict schema and `affectedKeys().hasOnly(...)` filters prevent setting unwhitelisted fields like `role` or `isAdmin`).

### #3 Post Hijack (Plagiarizing Creator UID)
*   **Target Path:** `/posts/post_abc`
*   **Operation:** `CREATE`
*   **Payload:** `{ "id": "post_abc", "authorId": "victim_uid", "authorName": "Victim", "content": "I am a victim", "likes": 0, "createdAt": "2026-05-21T21:35:00" }`
*   **Context:** `attacker_uid` submits a post declaring `authorId` as `victim_uid` to frame or spoof posts.
*   **Result:** `PERMISSION_DENIED` (`authorId` must match `request.auth.uid`).

### #4 Den-of-Wallet Resource Exhaustion (ID Poisoning)
*   **Target Path:** `/posts/A_VERY_LONG_GARBAGE_KEY_THAT_EXCEEDS_128_CHARACTERS_TO_BLOW_UP_INDEX_SIZE_AND_EXHAUST_RESOURCES_ABC_DEF_GHI_JKL_MNO_PQR_STU_VWX_YZ`
*   **Operation:** `CREATE`
*   **Payload:** `{ "id": "A_VERY_LONG_GARBAGE_...", "authorId": "attacker_uid", "authorName": "Attacker", "content": "Spam", "likes": 0, "createdAt": "request.time" }`
*   **Context:** Attacker issues documents with massively size-bloated IDs or fields.
*   **Result:** `PERMISSION_DENIED` (Document ID length check: `id.size() <= 128` and regex check prevents invalid patterns).

### #5 Self-Tipping / Like Inflation Bypass
*   **Target Path:** `/posts/post_abc`
*   **Operation:** `UPDATE`
*   **Payload:** `{ "content": "Malicious like bypass", "likes": 9999999, "likedBy": ["user_1", "user_2"] }`
*   **Context:** Attacker modifies likes directly to a highly inflated number without completing incremental tracking.
*   **Result:** `PERMISSION_DENIED` (Updates to likes must enforce increment logic + `affectedKeys().hasOnly(['likes', 'likedBy'])`).

### #6 System Parameter Vandalism (Immortal Field Mutating)
*   **Target Path:** `/posts/post_abc`
*   **Operation:** `UPDATE`
*   **Payload:** `{ "id": "post_abc", "authorId": "new_guy_uid", "createdAt": "2020-01-01T00:00:00Z", "content": "Updated content" }`
*   **Context:** Attacker updates the `authorId` or immutable `createdAt` metadata fields on an existing post.
*   **Result:** `PERMISSION_DENIED` (Immutable field check block: `incoming().authorId == existing().authorId`).

### #7 Unauthorized Write to Read-Only Court Catalog
*   **Target Path:** `/courts/court_123`
*   **Operation:** `CREATE` / `WRITE`
*   **Payload:** `{ "id": "court_123", "name": "Free Court", "location": "Underground", "sport": "MMA", "pricePerHour": 0 }`
*   **Context:** Attacker registers a free virtual court directly to the app's catalog.
*   **Result:** `PERMISSION_DENIED` (Court catalog collection setup has write restrictions to prevent random client listings).

### #8 Double Booking / Time-Slot Identity Forgery
*   **Target Path:** `/bookings/booking_123`
*   **Operation:** `CREATE`
*   **Payload:** `{ "id": "booking_123", "courtId": "court_xxx", "userId": "victim_uid", "userName": "Victim", "date": "2026-06-01", "timeSlot": "12:00 - 13:00", "pricePaid": 0, "createdAt": "request.time" }`
*   **Context:** Non-admin submits a booking for another athlete's user ID.
*   **Result:** `PERMISSION_DENIED` (`userId` must match `request.auth.uid`).

### #9 State Shortcutting / Faking Match Results
*   **Target Path:** `/matches/match_123`
*   **Operation:** `UPDATE`
*   **Payload:** `{ "status": "completed", "score": "Challenger Wins", "opponentId": "opponent_uid" }`
*   **Context:** Opponent/Challenger skips directly to 'completed' status and declares a self-serving victory score without participant verification or state transitions.
*   **Result:** `PERMISSION_DENIED` (Strict state status checks and verification filters on scoring edits).

### #10 Chat Conversation Phantom Insert (Ghost Participant)
*   **Target Path:** `/chats/chat_abc`
*   **Operation:** `UPDATE`
*   **Payload:** `{ "participants": ["attacker_uid"], "lastMessage": "Hacked", "updatedAt": "request.time" }`
*   **Context:** Attacker wipes other original participants from chat, locking them out and taking it over.
*   **Result:** `PERMISSION_DENIED` (Cannot overwrite or mutate participants list unless conforming to strict join/leave operations that preserve initial membership).

### #11 Timeline Forgery (Impersonating message sender in another chat)
*   **Target Path:** `/chats/chat_abc/messages/msg_999`
*   **Operation:** `CREATE`
*   **Payload:** `{ "id": "msg_999", "senderId": "victim_uid", "senderName": "Victim", "text": "I yield!", "createdAt": "request.time" }`
*   **Context:** Attacker sends a chat message with a forged `senderId` to trick other players.
*   **Result:** `PERMISSION_DENIED` (The `senderId` of chat messages must match the calling user's UID AND they must be verified members of the parent chat's participants list).

### #12 Direct Message History Modification (Gaslighting)
*   **Target Path:** `/chats/chat_abc/messages/msg_123`
*   **Operation:** `UPDATE`
*   **Payload:** `{ "text": "This message was never sent" }`
*   **Context:** Attacker edits their previous conversational messages to gaslight participants.
*   **Result:** `PERMISSION_DENIED` (Messages subcollection prohibits mutations or modifications once created).
