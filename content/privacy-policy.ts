export type PrivacyPolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const privacyPolicySections: PrivacyPolicySection[] = [
  {
    title: "1. Introduction",
    paragraphs: [
      "This Privacy Policy describes how RoA Interactive, operated as an individual / sole proprietorship under the public-facing brand RoA Interactive, handles information in connection with Move Your Butt and this website.",
      "It applies to the game, its multiplayer and voice features, the official website, and related online features. It does not replace the separate privacy notices of Unity Technologies, Exit Games / Photon, Google, or other platform providers that may process information under their own terms.",
    ],
  },
  {
    title: "2. Information We Collect and Process",
    paragraphs: [
      "Move Your Butt creates a Unity Authentication anonymous player account when the player launches the game. The game obtains a Unity Authentication Player ID and sends the anonymous authentication/session process through Unity Gaming Services.",
      "The game stores and uses a player-chosen display name. When a name is set or read back, it is synchronized with Unity Authentication and saved as a public player-name field in Unity Cloud Save so that players can search for and find one another. Unity Friends and Unity Cloud Save are initialized and used for friend requests and public profile-name lookup.",
      "Photon Fusion 2 provides multiplayer networking in Shared Mode. The game processes the Unity Authentication Player ID and display name as player identifiers, room/session names, matchmaking and lobby metadata, team and slot assignments, and gameplay/network state required to synchronize players and rounds.",
      "Vivox provides voice and text communication. The game joins a non-positional group voice/text channel using the multiplayer room name. It processes the Unity Authentication Player ID, Vivox display name, participant and channel state, speech-detection state, sent text messages, and voice audio while the feature is connected.",
      "The game does not currently show verified integrations for advertising SDKs or payment/purchase SDKs. The Unity project manifest does not include an advertising or in-app-purchase SDK, and no advertising or payment implementation was identified. This may change if a future build adds one.",
    ],
    bullets: [
      "Information provided or selected by a player: display name and text chat messages.",
      "Information automatically processed for online features: authentication identifiers, session tokens, network and session metadata, participant identifiers, device/service connection metadata, and gameplay state.",
      "Information processed by third parties: Unity Authentication, Cloud Save and Friends data; Photon room/network data; and Vivox voice/text/session data.",
    ],
  },
  {
    title: "3. Anonymous Authentication",
    paragraphs: [
      "At startup, Move Your Butt initializes Unity Gaming Services and signs in anonymously through Unity Authentication. The process creates a persistent Unity player account and a pseudonymous Unity Authentication Player ID. Authentication and session tokens are used to establish and maintain authenticated online services.",
      "Anonymous authentication means that the game does not require the player to provide a password or conventional account identity to start; it does not mean that no identifiers or technical information are processed. The Player ID is shared with integrated Unity services and is used to connect the same player across Authentication, Cloud Save, Friends, Photon lobby/game logic, and Vivox.",
      "The source code does not contain a method for linking the anonymous account to an additional identity provider. Account retention and linked-identity options are controlled by Unity Authentication configuration and the Unity service account lifecycle.",
    ],
  },
  {
    title: "4. Multiplayer Features",
    paragraphs: [
      "Photon Fusion 2 is used with GameMode.Shared and Photon Cloud name-server matchmaking. The project uses public quick-match and private-room flows, a private lobby name \"PrivateRooms\" for private rooms, room/session names, lobby statistics disabled, no fixed region, and no empty-room TTL setting.",
      "When players join a match, the game exchanges Unity Player IDs and display names, player positions and gameplay state, team and slot assignments, and session metadata needed to run and synchronize the match. Photon and the network connection also require technical connection information, which can include IP address and network/transport information, as part of delivering multiplayer.",
      "Persistent gameplay records, such as a permanent match history database, are not identified in the source. Photon is used for real-time networking. Retention of Photon logs and transient room/session information is primarily controlled by the Photon service configuration and Photon policies.",
    ],
  },
  {
    title: "5. Voice Chat",
    paragraphs: [
      "Move Your Butt requests microphone access through the platform to enable in-game voice chat. Voice chat is enabled when Vivox initializes and the player joins a Fusion session. The game may join the same named channel for voice and text, and players can mute the microphone or use a separate incoming voice volume control.",
      "Vivox processes voice audio so it can transmit communication between participants. It also processes the Unity Player ID, display name, channel name, participant status, speech-detection state, IP and network connection information, and text chat content when the player sends or receives it.",
      "The game implementation does not enable or implement a separate server-side voice-recording feature. It does not configure a recording or transcription feature in source code. A third-party network or platform may still process audio temporarily for transport, moderation, reliability, or service operations. We cannot verify or promise that every temporary buffer or network log is absent. Voice data, recordings, and temporary audio processing retention are therefore governed by the applicable Vivox and Unity configuration and service documentation.",
    ],
    bullets: [
      "Text chat is implemented: the game sends and receives directed and channel text messages through Vivox.",
      "Voice recordings are not intentionally enabled by the inspected game implementation.",
      "Players should not share sensitive personal information in voice or text chat.",
    ],
  },
  {
    title: "6. How We Use Information",
    paragraphs: [
      "We use or enable processing of information for: anonymous authentication and account continuity; display-name and friend features; matchmaking and multiplayer room creation; synchronization of gameplay and player state; voice and text communication; troubleshooting and protecting service availability; and preventing abuse, fraud, or unauthorized access.",
      "RoA Interactive does not operate a custom analytics, advertising, payment, or crash-reporting backend in the inspected implementation. Unity or third-party SDKs may process technical information under their own service requirements.",
    ],
  },
  {
    title: "7. Third-Party Services",
    paragraphs: [
      "Move Your Butt uses Unity Gaming Services, including Unity Authentication, Cloud Save, Friends, and Vivox. Unity Privacy Policy: https://unity.com/legal/game-player-and-app-user-privacy-policy",
      "Move Your Butt uses Photon Fusion 2 / Photon Cloud for matchmaking and multiplayer networking. Photon / Exit Games Privacy & Cookie Policy: https://www.photonengine.com/terms/privacyandcookiepolicy",
      "Vivox Unity SDK documentation: https://docs.unity3d.com/Packages/com.unity.services.vivox@16.9/manual/index.html",
      "These providers receive and process information as service providers or independent providers according to their respective policies. They may process data in locations and for purposes described in their own notices.",
    ],
  },
  {
    title: "8. Data Sharing",
    paragraphs: [
      "Information may be transmitted to Unity Authentication, Unity Cloud Save, Unity Friends, Vivox, and Photon to provide the relevant game feature. Multiplayer participants receive identifiers, names, lobby/room information, and gameplay state necessary for the match. Voice and text participants receive the communication necessary to use those features.",
      "We may share information with a service provider for support or security, or disclose information where required by applicable law or necessary to protect players and our services. We do not sell player information based on the integrations identified in this project.",
    ],
  },
  {
    title: "9. Data Retention",
    paragraphs: [
      "Unity Authentication anonymous accounts and session records are retained by Unity according to its account and service lifecycle. The inspected project does not contain a Unity account-deletion API or a custom account deletion backend.",
      "The public display name is retained in Unity Cloud Save until changed or deleted through an applicable service process. Friends and friend requests are retained by Unity Friends until removed or deleted through a supported account/service process.",
      "Photon rooms and matchmaking sessions are transient and exist to deliver multiplayer. Provider-controlled logs and technical records may persist according to Photon configuration and policy.",
      "Vivox voice/text sessions are transient. Temporary transport and service records, if retained by Unity/Vivox or a platform, are governed by provider configuration and policy. We have not verified a specific retention period or server-side recording configuration.",
    ],
  },
  {
    title: "10. Account and Data Deletion",
    paragraphs: [
      "To request deletion of a Move Your Butt account and associated data, players may email support@roa.co.in or use the Account Deletion page. The request must include the Unity Authentication Player ID, the approximate date or device used to create the account, and an email address for response.",
      "The Unity Authentication Player ID is displayed in the player's Profile and can be copied there. The code currently inspected does not contain an implemented Settings → Delete Account flow, so an in-game deletion control should not yet be presented as available.",
      "RoA Interactive will use the Player ID to locate the account and associated public name or friend data where those records are controlled through Unity services. Deletion will remove or request removal of data that RoA Interactive directly controls. Unity, Photon, and Vivox may separately retain provider-controlled records under their own retention and legal obligations.",
      "Account identity is verified using the submitted Unity Player ID and supporting account/device details. We may retain limited information if required for security, fraud prevention, dispute resolution, or legal compliance. No fixed completion timeframe is currently published until the publisher confirms its deletion workflow and third-party deletion capabilities.",
    ],
  },
  {
    title: "11. Data Security",
    paragraphs: [
      "RoA Interactive and the service providers use reasonable technical and organizational measures appropriate to the services, including provider authentication and encrypted network transport where supported. No system can be guaranteed completely secure.",
    ],
  },
  {
    title: "12. Children's Privacy",
    paragraphs: [
      "The intended audience and applicable Google Play target-audience declaration have not been verified in the source or Play Console. We therefore do not claim that the game is directed to a particular age group or that any specific children's privacy law, including COPPA, is satisfied.",
      "Parents or guardians who believe a child has provided information through Move Your Butt may contact support@roa.co.in. Players should obtain appropriate consent where required before using online chat features.",
    ],
  },
  {
    title: "13. International Data Transfers",
    paragraphs: [
      "Unity, Photon, Vivox, and relevant platform providers may process and transfer information to countries or regions in which they operate or maintain infrastructure. The exact storage locations are not verified in the project.",
      "Where applicable, providers use their own contractual, technical, and legal transfer safeguards. This policy does not claim a specific country or region for any service.",
    ],
  },
  {
    title: "14. User Privacy Rights",
    paragraphs: [
      "Depending on applicable law, players may request access to, correction or deletion of, or a copy of their personal information, object to or restrict certain processing, or withdraw consent where consent is the basis for processing.",
      "Requests can be sent to support@roa.co.in. Include the Unity Authentication Player ID and enough identifying information for us to verify the request. We may need to coordinate with Unity or another provider and may decline requests that cannot be verified or are excluded by law.",
    ],
  },
  {
    title: "15. Changes to This Policy",
    paragraphs: [
      "We may update this policy when our game, integrations, or legal requirements change. We will update the Last Updated date and publish the revised policy at https://roa.co.in/privacy-policy/.",
      "Material changes that affect game features or data collection may also be communicated through the game or official website where appropriate.",
    ],
  },
  {
    title: "16. Contact Information",
    paragraphs: [
      "RoA Interactive",
      "Website: https://roa.co.in",
      "Privacy support email: support@roa.co.in",
      "Account deletion: https://roa.co.in/delete-account/",
    ],
  },
];
